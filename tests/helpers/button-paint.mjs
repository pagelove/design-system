// Read the known pl-button paint stack at the label, not the element's often
// transparent background. Unknown paint must be reviewed, never counted as a pass.
export function inspectButtonPaint(button) {
  const fail = reason => ({status:'unresolved',reason});
  // aria-disabled does not deactivate an href. Navigation links must still pass.
  if (button.tagName==='BUTTON' && (button.disabled || button.getAttribute('aria-disabled')==='true' || button.classList.contains('is-skeleton'))) return {status:'inactive',reason:'Disabled/loading/skeleton controls are recorded separately from active text contrast.'};
  const rgba = css => {
    if (!CSS.supports('color',css)) throw new Error('Unsupported color: '+css);
    const context=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    context.clearRect(0,0,1,1);context.fillStyle=css;context.fillRect(0,0,1,1);
    const data=[...context.getImageData(0,0,1,1).data];return [...data.slice(0,3),data[3]/255];
  };
  const over=(paint,base)=>base.map((v,i)=>paint[i]*paint[3]+v*(1-paint[3]));
  const luminance=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
  const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
  const firstLayer=value=>{let level=0;for(let i=0;i<value.length;i++){if(value[i]==='(')level++;if(value[i]===')')level--;if(value[i]===','&&level===0)return value.slice(0,i);}return value;};
  const stops=value=>{
    if (!/^linear-gradient\(/.test(value) || /\b(?:in|calc|var)\b/.test(value)) throw new Error('Unsupported gradient interpolation');
    const colors=[...value.matchAll(/rgba?\([^)]+\)/g)].map(m=>rgba(m[0]));
    if(colors.length!==2)throw new Error('Expected two computed gradient stops');
    return colors;
  };
  try {
    const label=button.querySelector('.pl-button__label')||button;
    const style=getComputedStyle(button), text=getComputedStyle(label), after=getComputedStyle(button,'::after'), before=getComputedStyle(button,'::before');
    const ancestors=[];for(let el=button;el;el=el.parentElement)ancestors.push(el);
    let background=[255,255,255];
    for(const el of ancestors.reverse()){
      const s=getComputedStyle(el);
      if(s.backgroundImage!=='none'||s.opacity!=='1'||s.filter!=='none'||s.mixBlendMode!=='normal')return fail('Unresolved ancestor/element image, opacity, filter or blend');
      background=over(rgba(s.backgroundColor),background);
    }
    const outerBackground=[...background];
    let surface=rgba(after.backgroundColor);
    if(after.backgroundImage!=='none'){
      // Outlined-gradient buttons paint a solid first gradient over the padding
      // box. Their decorative border is outside the label's background.
      const colors=stops(firstLayer(after.backgroundImage));
      if(JSON.stringify(colors[0])!==JSON.stringify(colors[1]))return fail('Non-solid pseudo-element gradient needs pixel review');
      surface=colors[0];
    }
    surface[3]*=Number(after.opacity);
    if(Number(before.opacity)>0 && surface[3]<1)return fail('Visible glow under a translucent label surface');
    if(after.filter!=='none'||after.mixBlendMode!=='normal'||text.opacity!=='1')return fail('Unresolved pseudo/text filter, blend or opacity');
    background=over(surface,background);
    let foregrounds=[rgba(text.color)],method='computed solid paint';
    if(text.backgroundImage!=='none'){
      if(![text.backgroundClip,text.webkitBackgroundClip].includes('text'))return fail('Label has a non-text background image');
      const [a,b]=stops(text.backgroundImage);
      foregrounds=Array.from({length:17},(_,i)=>a.map((v,j)=>v+(b[j]-v)*i/16));
      method='17 samples of the computed two-stop text gradient';
    } else if(label!==button) background=over(rgba(text.backgroundColor),background);
    const ratio=Math.min(...foregrounds.map(fg=>contrast(over(fg,background),background)));
    const focusVisible=button.matches(':focus-visible')||button.classList.contains('is-focus');
    const focusRatio=focusVisible?contrast(over(rgba(style.outlineColor),outerBackground),outerBackground):null;
    return {status:ratio>=4.5?'pass':'fail',ratio,method,foreground:text.color,elementBackground:style.backgroundColor,pseudoBackground:after.backgroundColor,paintedBackground:background,
      hover:button.matches(':hover'),pressed:button.matches(':active'),focusVisible,focusRatio,outlineWidth:parseFloat(style.outlineWidth),outlineStyle:style.outlineStyle,forcedColors:matchMedia('(forced-colors:active)').matches};
  } catch(error) {return fail(error.message);}
}

export async function settledButtonPaint(locator) {
  await locator.evaluate(async el=>{
    getComputedStyle(el,'::after').backgroundColor;
    await Promise.all(document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})));
  });
  return locator.evaluate(inspectButtonPaint);
}

// Resolve ordinary text only when its entire paint stack is solid and visible.
// Measure each text run, including differently styled descendants, and reject
// occlusion, clipping and unsupported image/filter/opacity/pseudo-element stacks.
export function inspectSolidTextPaint(element) {
  const scrollers=[];for(let el=element;el;el=el.parentElement)scrollers.push({el,left:el.scrollLeft,top:el.scrollTop});
  const fail=reason=>({status:'unresolved',reason});
  const rgba=css=>{const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});if(!CSS.supports('color',css))throw Error('Unsupported color');ctx.fillStyle=css;ctx.fillRect(0,0,1,1);const a=[...ctx.getImageData(0,0,1,1).data];return [...a.slice(0,3),a[3]/255];};
  const over=(fg,bg)=>bg.map((v,i)=>fg[i]*fg[3]+v*(1-fg[3]));
  const luminance=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const contrast=(fg,bg)=>{const a=luminance(fg),b=luminance(bg);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);};
  try {
    element.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
    const runs=[],walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);let node;
    while((node=walker.nextNode())){
      if(!node.textContent.trim())continue;
      const owner=node.parentElement,range=document.createRange();range.selectNodeContents(node);
      const rects=[...range.getClientRects()].filter(r=>r.width&&r.height);
      if(!rects.length)return fail('Text is not rendered');
      const ancestors=[];for(let el=owner;el;el=el.parentElement)ancestors.push(el);
      let background=[255,255,255];
      for(const el of ancestors.reverse()){
        const s=getComputedStyle(el);
        if(s.backgroundImage!=='none'||s.opacity!=='1'||s.filter!=='none'||s.backdropFilter!=='none'||s.mixBlendMode!=='normal'||s.visibility!=='visible'||s.textShadow!=='none')return fail('Unsupported text paint, visibility or effect');
        for(const pseudo of ['::before','::after']){const p=getComputedStyle(el,pseudo);if(!['none','normal'].includes(p.content)&&p.display!=='none'&&p.opacity!=='0')return fail('Text has a generated paint layer');}
        background=over(rgba(s.backgroundColor),background);
      }
      // Character centres avoid treating a sibling/overlay as the text's surface.
      for(let index=0;index<node.length;index++){
        if(!node.textContent[index].trim())continue;
        range.setStart(node,index);range.setEnd(node,index+1);
        for(const r of range.getClientRects()){
          if(r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1)return fail('Text is outside the viewport');
          const top=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
          if(!top||!(top===owner||owner.contains(top)))return fail('Text is obscured or clipped');
        }
      }
      const style=getComputedStyle(owner),fg=rgba(style.color);
      if(style.webkitTextFillColor&&style.webkitTextFillColor!==style.color)return fail('Text fill differs from its solid foreground');
      runs.push({text:node.textContent.trim(),foreground:style.color,background,ratio:contrast(over(fg,background),background)});
    }
    if(!runs.length)return fail('No measurable text');
    const ratio=Math.min(...runs.map(r=>r.ratio));
    return {status:ratio>=4.5?'pass':'fail',ratio,method:'solid text-run paint with character occlusion checks',runs};
  }catch(error){return fail(error.message);}
  finally {for(const {el,left,top}of scrollers.reverse())el.scrollTo({left,top,behavior:'instant'});}
}

export async function resolveContrastIncompletes(page, scan) {
  const resolved=[],unresolved=[];
  for(const rule of scan.incomplete){
   if(!rule.nodes.length){unresolved.push({rule:rule.id,reason:'Incomplete rule has no inspectable targets'});continue;}
   for(const node of rule.nodes){
    if(rule.id!=='color-contrast'||node.target.length!==1||typeof node.target[0]!=='string'){unresolved.push({rule:rule.id,target:node.target});continue;}
    let result;
    try{
      const target=page.locator(node.target[0]);
      if(await target.count()!==1){unresolved.push({rule:rule.id,target:node.target,reason:'Target is missing or ambiguous'});continue;}
      const button=target.locator('xpath=ancestor-or-self::*[(self::button or self::a[@href]) and contains(concat(" ",normalize-space(@class)," ")," pl-button ")][1]');
      result=await button.count()===1?await settledButtonPaint(button):await target.evaluate(inspectSolidTextPaint);
    }catch(error){result={status:'unresolved',reason:error.message};}
    const record={rule:rule.id,target:node.target,result};
    (['pass','inactive'].includes(result.status)?resolved:unresolved).push(record);
  }
  }
  return {resolved,unresolved};
}

import{i as e,s as t,x as r}from"./lit-element-STRtOusB.js";import{e as o}from"./custom-element-DPYutfhb.js";import{n as s}from"./property-BjK_DIN0.js";import"./query-assigned-elements-F9pHSIbK.js";const i=e`
  * {
    box-sizing: border-box;
  }

  :host {
    position: relative;
  }
`;var n,l,a,c=Object.defineProperty,u=Object.getOwnPropertyDescriptor,d=e=>{throw TypeError(e)},m=(e,t,r,o)=>{for(var s,i=o>1?void 0:o?u(t,r):t,n=e.length-1;n>=0;n--)(s=e[n])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&c(t,r,i),i},p=(e,t,r)=>(((e,t,r)=>{t.has(e)||d("Cannot "+r)})(e,t,"read from private field"),r?r.call(e):t.get(e));let h=class extends t{constructor(){var e,t,r;super(...arguments),e=this,(t=n).has(e)?d("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),this._currentImageIndex=1,this._imageCount=0}render(){return r`
            <slot id="slider" name="slider"></slot>
            <slot id="button" name="button" @click="${this._handleButtonClick}"></slot>
        `}_handleButtonClick(){const e=p(this,n,l)?.querySelector(".slider-slide.is-active.is-visible .slider__item");e?e.click():p(this,n,a).click()}};n=new WeakSet,l=function(){const e=this.shadowRoot?.querySelector("#slider");if(!e)return null;return e.assignedElements({flatten:!0})[0]||null},a=function(){const e=p(this,n,l)?.querySelector("a.slider__item");return e||null},h.styles=[i],m([s({type:Number})],h.prototype,"_currentImageIndex",2),m([s({type:Number})],h.prototype,"_imageCount",2),h=m([o("toujou-portfolio-gallery")],h);
//# sourceMappingURL=toujou-portfolio-gallery.js.map

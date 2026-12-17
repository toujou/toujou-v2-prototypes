const r={title:"COMPONENTS/HTML With Text",argTypes:{layout:{table:{category:"html with text Settings",defaultValue:{summary:"33-left"}},name:"Layout",description:"Choose the HTML with text layout",options:["33-left","33-right","50-left","50-right","66-left","66-right","multicolumn-left","multicolumn-right"],control:{type:"radio"},required:!0}}};function u(){return`
        <toujou-grid-column class="grid-column">
            <toujou-html-container class="html-container" fullwidth>
                <div style="border: 3px dashed lightcoral; padding: 2rem;">
                    <h1>Hello</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>
            </toujou-html-container>
        </toujou-grid-column>
    `}function o(){return`
        <toujou-grid-column class="grid-column">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </toujou-grid-column>
    `}function a(e){return`
        ${e?u():o()}
        ${e?o():u()}
    `}function m(e){return`
        ${e?u():o()}
        ${o()}
        ${e?o():u()}
    `}const s=e=>{let n="33-left",t=!0,l=2;switch(e.layout){case"33-left":{n="third-left",t=!0;break}case"33-right":{n="third-right",t=!1;break}case"50-left":{n="half-left",t=!0;break}case"50-right":{n="half-right",t=!1;break}case"66-left":{n="third-right",t=!0;break}case"66-right":{n="third-left",t=!1;break}case"multicolumn-left":{n="third-left",t=!0;break}case"multicolumn-right":{n="third-left",t=!1;break}}return(e.layout==="multicolumn-left"||e.layout==="multicolumn-right")&&(l=3),`
        <main>
            <toujou-grid class="grid" grid-type="default" number-of-columns="${l}" column-layout="${n}">
                ${l===2?a(t):m(t)}
            </toujou-grid>
        </main>
    `},i=s.bind({});i.args={layout:"33-left"};const c=["HtmlWithTextStoryProps"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: HtmlWithTextStoryProps) => {
    let columnLayout = '33-left';
    let htmlOnTheLeft = true;
    let numberOfColumns = 2;

    switch (args.layout) {
        case '33-left': {
            columnLayout = 'third-left';
            htmlOnTheLeft = true;
            break;
        }
        case '33-right': {
            columnLayout = 'third-right';
            htmlOnTheLeft = false;
            break;
        }
        case '50-left': {
            columnLayout = 'half-left';
            htmlOnTheLeft = true;
            break;
        }
        case '50-right': {
            columnLayout = 'half-right';
            htmlOnTheLeft = false;
            break;
        }
        case '66-left': {
            columnLayout = 'third-right';
            htmlOnTheLeft = true;
            break;
        }
        case '66-right': {
            columnLayout = 'third-left';
            htmlOnTheLeft = false;
            break;
        }
        case 'multicolumn-left': {
            columnLayout = 'third-left';
            htmlOnTheLeft = true;
            break;
        }
        case 'multicolumn-right': {
            columnLayout = 'third-left';
            htmlOnTheLeft = false;
            break;
        }
    }

    if (args.layout === 'multicolumn-left' || args.layout === 'multicolumn-right') {
        numberOfColumns = 3;
    }

    return \`
        <main>
            <toujou-grid class="grid" grid-type="default" number-of-columns="\${numberOfColumns}" column-layout="\${columnLayout}">
                \${numberOfColumns === 2 ? renderTwoColumns(htmlOnTheLeft) : renderThreeColumns(htmlOnTheLeft)}
            </toujou-grid>
        </main>
    \`
}`,...i.parameters?.docs?.source}}};const d=Object.freeze(Object.defineProperty({__proto__:null,HtmlWithTextStoryProps:i,__namedExportsOrder:c,default:r},Symbol.toStringTag,{value:"Module"}));export{d as H};

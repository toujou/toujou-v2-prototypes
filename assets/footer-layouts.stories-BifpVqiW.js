const i={title:"COMPONENTS/Footer Layouts",parameters:{layout:"fullscreen"},argTypes:{columnCount:{table:{category:"Footer Layouts Settings",defaultValue:{summary:"4"}},name:"Column count",description:"Number of columns on the middle row",options:["1","2","3","4"],control:{type:"radio"},required:!0}}},a=e=>{const n=[{name:"outer-left",title:"Outer left",id:"c3907"},{name:"inner-left",title:"Inner left",id:"c3908"},{name:"inner-right",title:"Inner right",id:"c3909"},{name:"outer-right",title:"Outer right",id:"c3910"}].slice(0,Number(e.columnCount)).map(o=>`
            <div class="footer-layout__column" data-column-name="${o.name}">
                <span id="${o.id}"></span>
                <h3>${o.title}</h3>
                <ul>
                    <li><a href="#">Link one</a></li>
                    <li><a href="#">Link two</a></li>
                    <li><a href="#">Link three</a></li>
                </ul>
            </div>
        `).join("");return`
        <footer class="footer footer-layout" data-footer-layout="fourColumns" data-footer-column-count="${e.columnCount}">
            <div class="footer-layout__content">
                <div class="footer-layout__row" data-row-name="intro">
                    <div class="footer-layout__column" data-column-name="intro">
                        <span id="c3906"></span>
                        <h3>Intro</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    </div>
                </div>
            
                <div class="footer-layout__row" data-row-name="content">
                    ${n}
                </div>
            
                <div class="footer-layout__row" data-row-name="end">
                    <div class="footer-layout__column" data-column-name="end">
                        <span id="c3911"></span>
                        <h3>End</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    </div>
                </div>
            </div>
        </footer>
    `},t=a.bind({});t.args={columnCount:"4"};const r=["FooterLayouts"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: FooterLayoutsStoryProps) => {
    const columnsData = [
        { name: 'outer-left', title: 'Outer left', id: 'c3907'},
        { name: 'inner-left', title: 'Inner left', id: 'c3908' },
        { name: 'inner-right', title: 'Inner right', id: 'c3909' },
        { name: 'outer-right', title: 'Outer right', id: 'c3910' },
    ];

    const renderContentColumn = columnsData
        .slice(0, Number(args.columnCount))
        .map((column) => \`
            <div class="footer-layout__column" data-column-name="\${column.name}">
                <span id="\${column.id}"></span>
                <h3>\${column.title}</h3>
                <ul>
                    <li><a href="#">Link one</a></li>
                    <li><a href="#">Link two</a></li>
                    <li><a href="#">Link three</a></li>
                </ul>
            </div>
        \`)
        .join('');

    return \`
        <footer class="footer footer-layout" data-footer-layout="fourColumns" data-footer-column-count="\${args.columnCount}">
            <div class="footer-layout__content">
                <div class="footer-layout__row" data-row-name="intro">
                    <div class="footer-layout__column" data-column-name="intro">
                        <span id="c3906"></span>
                        <h3>Intro</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    </div>
                </div>
            
                <div class="footer-layout__row" data-row-name="content">
                    \${renderContentColumn}
                </div>
            
                <div class="footer-layout__row" data-row-name="end">
                    <div class="footer-layout__column" data-column-name="end">
                        <span id="c3911"></span>
                        <h3>End</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    </div>
                </div>
            </div>
        </footer>
    \`;
}`,...t.parameters?.docs?.source}}};const l=Object.freeze(Object.defineProperty({__proto__:null,FooterLayouts:t,__namedExportsOrder:r,default:i},Symbol.toStringTag,{value:"Module"}));export{l as F};

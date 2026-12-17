const n={"YYYY.MM.DD":"Y.m.d","YYYY/MM/DD":"Y/m/d","DD.MM.YYYY":"d.m.Y","DD/MM/YYYY":"d/m/Y"},s={single:"single",range:"range"},c={title:"COMPONENTS/Forms/Date Picker",argTypes:{dateFormat:{name:"Date format",description:"Set the date format",options:Object.values(n),control:{type:"radio"},required:!0},minDate:{name:"Earliest date",description:"Earliest selectable date",control:{type:"date"}},maxDate:{name:"Latest date",description:"Latest selectable date",control:{type:"date"}},showTime:{name:"Show time",description:"Show time on the datepicker",control:{type:"boolean"},required:!0},type:{name:"Type",description:"Set the input type",options:Object.values(s),control:{type:"radio"},required:!0}}};function o(t){if(isNaN(t))return"";const e=new Date(t);if(isNaN(e.getTime()))return"";const r=e.getFullYear(),i=(e.getMonth()+1).toString().padStart(2,"0"),p=e.getDate().toString().padStart(2,"0");return`${r}-${i}-${p}`}const m=t=>{const e=o(t.minDate),r=o(t.maxDate);return`
        <link rel="stylesheet" type="text/css" href="../../../../node_modules/flatpickr/dist/themes/light.css">

        <style>
            body {
                background-color: var(--color-bg);
            }
        </style>
        <form
            enctype="multipart/form-data"
            method="post"
            class="form"
            id="testform-1000091"
            action="#"
            novalidate>

            <toujou-input-group class="input-group input-group--date-jquery" data-format="Y-m-d">
				<label class="input-label" for="testform-1000091-datepicker-2">Date picker (jQuery)</label>
				<span class="input-description">This is a description</span>

		         <toujou-datepicker
                    class="datepicker"
                    date-format="${t.dateFormat}"
                    minDate="${e}"
                    maxDate="${r}"
                    mode="${t.type}"
                    ${t.showTime?"enableTime":""}
                >
                    <input
                        name="dateFrom"
                        class="form-control input input--datepicker"
                        placeholder="Select a date"
                        type="text"
                    />
                </toujou-datepicker>

               <span class="pristine-error form__error">This is an error message!</span>
	        </toujou-input-group>

        </form>
    `},a=m.bind({});a.args={dateFormat:n["YYYY.MM.DD"],minDate:Date.now(),maxDate:Date.now()+864e5*365,showTime:!1,type:s.single};const d=["DatePicker"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(args: DatepickerProps) => {
    const formattedMinDate = formatTimestamp(args.minDate);
    const formattedMaxDate = formatTimestamp(args.maxDate);

    return \`
        <link rel="stylesheet" type="text/css" href="../../../../node_modules/flatpickr/dist/themes/light.css">

        <style>
            body {
                background-color: var(--color-bg);
            }
        </style>
        <form
            enctype="multipart/form-data"
            method="post"
            class="form"
            id="testform-1000091"
            action="#"
            novalidate>

            <toujou-input-group class="input-group input-group--date-jquery" data-format="Y-m-d">
				<label class="input-label" for="testform-1000091-datepicker-2">Date picker (jQuery)</label>
				<span class="input-description">This is a description</span>

		         <toujou-datepicker
                    class="datepicker"
                    date-format="\${args.dateFormat}"
                    minDate="\${formattedMinDate}"
                    maxDate="\${formattedMaxDate}"
                    mode="\${args.type}"
                    \${args.showTime ? 'enableTime' : ''}
                >
                    <input
                        name="dateFrom"
                        class="form-control input input--datepicker"
                        placeholder="Select a date"
                        type="text"
                    />
                </toujou-datepicker>

               <span class="pristine-error form__error">This is an error message!</span>
	        </toujou-input-group>

        </form>
    \`;
}`,...a.parameters?.docs?.source}}};export{a as DatePicker,d as __namedExportsOrder,c as default};

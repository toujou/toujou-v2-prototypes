const p=[{id:1,elementDesign:"default",title:"This is a custom title!!!",description:"And this is a custom description, with somewhat long test to see what happens when it breaks into multiple lines",extension:"jpeg",size:"2 MB",href:"#",thumbnail:"https://picsum.photos/100"},{id:2,elementDesign:"default",title:"file_example_MP3_1MG",extension:"mp3",size:"1 MB",href:"#"},{id:3,elementDesign:"default",title:"file-example_PDF_1MB",extension:"pdf",size:"1,018 KB",href:"/fileadmin#"},{id:4,elementDesign:"primary",title:"forest - primary",description:"And this is a custom description, with somewhat long test to see what happens when it breaks into multiple lines",extension:"jpeg",size:"2 MB",href:"#",thumbnail:"https://picsum.photos/101"},{id:5,elementDesign:"secondary",title:"forest1 - secondary",description:"And this is a custom description, with somewhat long test to see what happens when it breaks into multiple lines",extension:"avi",size:"2 MB",href:"#"},{id:6,elementDesign:"inverted",title:"forest - inverted",description:"And this is a custom description, with somewhat long test to see what happens when it breaks into multiple lines",extension:"jpeg",size:"2 MB",href:"#",thumbnail:"https://picsum.photos/103"}],l=(i,t)=>{const e=`fd-meta-${i.id}`,n=i.description?`fd-description-${i.id}`:"",s=[e,n].filter(Boolean).join(" "),o=d(i.extension),a=c(o);return`
        <li class="file-downloads-item" data-item-type="${t}" data-element-design="${i.elementDesign}">
            <div class="file-downloads-item__content">
                ${i.thumbnail?`
                        <img
                            class="file-downloads-item__thumbnail"
                            src="${i.thumbnail}"
                            width="48"
                            height="48"
                            alt=""
                            title="${i.title}"
                            loading="lazy"
                            aria-hidden="true"
                        >
                    `:`
                        <toujou-icon class="icon file-downloads-item__icon" icon-name="${a}" icon-color="font-light"></toujou-icon>
                    `}

                <div class="file-downloads-item__header">
                    <h3 class="file-downloads-item__title">${i.title}</h3>
    
                    <div class="file-downloads-item__meta" id="${e}">
                        <span class="file-downloads-item__meta-info file-downloads-item__extension">
                            <span is-visually-hidden>Dateityp</span>
                            ${i.extension}
                        </span>
    
                        <span class="file-downloads-item__meta-info file-downloads-item__size">
                            <span is-visually-hidden>Dateigröße</span>
                            ${i.size}
                        </span>
                    </div>
                </div>

                ${i.description?`
                        <p class="file-downloads-item__description" id="${n}">
                            ${i.description}
                        </p>
                    `:""}

                <a
                    class="button file-downloads-item__button"
                    button-size="small"
                    button-variant="primary"
                    button-icon-position="left"
                    aria-label="Herunterladen: ${i.title}"
                    aria-describedby="${s}"
                    download=""
                    href="${i.href}"
                >
                    <toujou-icon class="icon file-downloads-item__button-icon" icon-name="file-download" icon-size="ms"></toujou-icon>
                    Herunterladen
                </a>
            </div>
        </li>
    `},d=i=>({jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",pdf:"application/pdf",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",odt:"application/vnd.oasis.opendocument.text",rtf:"application/rtf",csv:"text/csv",xls:"application/vnd.ms-excel",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",ods:"application/vnd.oasis.opendocument.spreadsheet",mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",flac:"audio/flac",mp4:"video/mp4",mov:"video/quicktime",avi:"video/x-msvideo",webm:"video/webm",zip:"application/zip",rar:"application/vnd.rar","7z":"application/x-7z-compressed",tar:"application/x-tar",gz:"application/gzip",html:"text/html",css:"text/css",js:"application/javascript",ts:"application/typescript",json:"application/json",xml:"application/xml"})[i.toLowerCase()]||"application/octet-stream",c=i=>i.startsWith("image/")?"file-image-outline":i.startsWith("audio/")?"file-music-outline":i.startsWith("video/")?"file-video-outline":i==="application/zip"||i==="application/x-zip-compressed"||i==="application/vnd.rar"||i==="application/x-rar-compressed"||i==="application/x-7z-compressed"||i==="application/x-tar"||i==="application/gzip"||i==="application/x-gzip"||i==="application/x-bzip2"||i==="application/x-xz"||i==="application/zstd"?"archive-outline":i==="text/csv"||i==="application/csv"||i==="text/tab-separated-values"?"file-delimited-outline":i.includes("spreadsheet")||i.includes("excel")||i==="application/vnd.oasis.opendocument.spreadsheet"?"file-table-outline":i.startsWith("text/")||i.includes("javascript")||i.includes("typescript")||i.includes("json")||i.includes("xml")?"file-code-outline":i==="application/pdf"||i.includes("wordprocessing")||i.includes("msword")||i.includes("opendocument.text")||i==="application/rtf"?"file-document-outline":"file-lines",r=(i,t)=>`
        <main>
            <div class="file-downloads" data-file-downloads-layout="${t}">
                <ul class="file-downloads__list">
                    ${i.map(e=>l(e,t)).join("")}
                </ul>
            </div>
        </main>
    `;export{p as f,r};

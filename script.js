let nameinput = document.querySelector("#NameInput")
let nameoutput = document.querySelectorAll(".NameOutput")

nameinput.addEventListener("input",function(){
    nameoutput.forEach(function(dets){
        dets.textContent = nameinput.value;
    })
});

let mobileinput = document.querySelector("#Mobileinput")
let mobileoutput = document.querySelectorAll("#number")

mobileinput.addEventListener("input",function(){
    mobileoutput.forEach(function(dets){
        dets.textContent = mobileinput.value;
    })
});

let emailinput = document.querySelector("#Emailinput")
let emailoutput = document.querySelectorAll("#email")

emailinput.addEventListener("input",function(){
    emailoutput.forEach(function(dets){
        dets.textContent = emailinput.value;
    })
});

let cityinput = document.querySelector("#cityinput")
let cityoutput = document.querySelectorAll("#city")

cityinput.addEventListener("input",function(){
    cityoutput.forEach(function(dets){
        dets.textContent = cityinput.value;
    })
});

let linkedinput = document.querySelector("#linkedinput")
let linkedoutput = document.querySelectorAll("#linkedinoutput")

linkedinput.addEventListener("input",function(){
    let url = linkedinput.value;
    if(url !== "" && !url.startsWith("http://") && !url.startsWith("https://")){
        url = "https://" + url;
    }
    linkedoutput.forEach(function(dets){
        dets.href = url;
    })
});

let instituteinput = document.querySelector("#instituteinput")
let instituteoutput = document.querySelectorAll("#instname")

instituteinput.addEventListener("input",function(){
    instituteoutput.forEach(function(dets){
        dets.textContent = instituteinput.value;
    })
});

let courseinput = document.querySelector("#courseinput")
let courseoutput = document.querySelectorAll("#crse")

courseinput.addEventListener("input",function(){
    courseoutput.forEach(function(dets){
        dets.textContent = courseinput.value;
    })
});

let yearinput = document.querySelector("#yearinput")
let yearoutput = document.querySelectorAll("#yearoutput")

yearinput.addEventListener("input",function(){
    yearoutput.forEach(function(dets){
        dets.textContent = yearinput.value;
    })
});

let cgpainput = document.querySelector("#cgpainput")
let cgpaoutput = document.querySelectorAll("#cgpaoutput")

cgpainput.addEventListener("input",function(){
    cgpaoutput.forEach(function(dets){
        dets.textContent = cgpainput.value;
    })
});

let cskillsinput = document.querySelector("#Cskills")
let cskillsoutput = document.querySelectorAll("#corski")

cskillsinput.addEventListener("input",function(){
    cskillsoutput.forEach(function(dets){
        dets.textContent = "Core Skills : " + cskillsinput.value;
    })
});

let toolsinput = document.querySelector("textarea#tools")
let toolsoutput = document.querySelectorAll(".Resumetemplate #tools")

toolsinput.addEventListener("input",function(){
    toolsoutput.forEach(function(dets){
        dets.textContent = "Tools/Software known : " + toolsinput.value;
    })
});

let langinput = document.querySelector("#langinput")
let langoutput = document.querySelectorAll("#lang")

langinput.addEventListener("input",function(){
    langoutput.forEach(function(dets){
        dets.textContent = "Languages Known : " + langinput.value;
    })
});

let sskillsinput = document.querySelector("#sskillsinput")
let sskillsoutput = document.querySelectorAll("#soft")

sskillsinput.addEventListener("input",function(){
    sskillsoutput.forEach(function(dets){
        dets.textContent = "Soft Skills : " + sskillsinput.value;
    })
});

let pnameinput = document.querySelector("#pnameinput")
let pnameoutput = document.querySelectorAll("#pnameoutput")

pnameinput.addEventListener("input",function(){
    pnameoutput.forEach(function(dets){
        dets.textContent = pnameinput.value;
    })
});

let pdesinput = document.querySelector("#pdesinput")
let pdesoutput = document.querySelectorAll("#descrp")

pdesinput.addEventListener("input",function(){
    pdesoutput.forEach(function(dets){
        dets.textContent = pdesinput.value;
    })
});

let techinput = document.querySelector("#techinput")
let techoutput = document.querySelectorAll("#techuse")

techinput.addEventListener("input",function(){
    techoutput.forEach(function(dets){
        dets.textContent = "Technologies Used : " + techinput.value;
    })
});

let livelinkinput = document.querySelector("#livelinkinput")
let livelinkoutput = document.querySelectorAll("#liveoutput")

livelinkinput.addEventListener("input",function(){
    let url = livelinkinput.value;
    if(url !== "" && !url.startsWith("http://") && !url.startsWith("https://")){
        url = "https://" + url;
    }
    livelinkoutput.forEach(function(dets){
        dets.href = url;
    })
});

let githubinput = document.querySelector("#githubinput")
let githuboutput = document.querySelectorAll("#PerDet #gitoutput, #cont #gitoutput")

githubinput.addEventListener("input",function(){
    let url = githubinput.value;
    if(url !== "" && !url.startsWith("http://") && !url.startsWith("https://")){
        url = "https://" + url;
    }
    githuboutput.forEach(function(dets){
        dets.href = url;
    })
});

let gitinput = document.querySelector("#gitinput")
let gitoutput = document.querySelectorAll("#Projects #gitoutput")

gitinput.addEventListener("input",function(){
    let url = gitinput.value;
    if(url !== "" && !url.startsWith("http://") && !url.startsWith("https://")){
        url = "https://" + url;
    }
    gitoutput.forEach(function(dets){
        dets.href = url;
    })
});

let companyinput = document.querySelector("#companyinput")
let companyoutput = document.querySelectorAll("#Cnameoutput")

companyinput.addEventListener("input",function(){
    companyoutput.forEach(function(dets){
        dets.textContent = companyinput.value;
    })
});

let roleinput = document.querySelector("#roleinput")
let roleoutput = document.querySelectorAll("#roleoutput")

roleinput.addEventListener("input",function(){
    roleoutput.forEach(function(dets){
        dets.textContent = roleinput.value;
    })
});

let employementinput = document.querySelector("#Employementtype")
let employementoutput = document.querySelectorAll("#etypeoutput")

employementinput.addEventListener("input",function(){
    employementoutput.forEach(function(dets){
        dets.textContent = employementinput.value;
    })
});

let startinput = document.querySelector("#startinput")
let endinput = document.querySelector("#endinput")
let stendoutput = document.querySelectorAll("#stendoutput")

startinput.addEventListener("input",function(){
    stendoutput.forEach(function(dets){
        dets.textContent = startinput.value + " - " + endinput.value;
    })
});

endinput.addEventListener("input",function(){
    stendoutput.forEach(function(dets){
        dets.textContent = startinput.value + " - " + endinput.value;
    })
});

let currentlyworkinginput = document.querySelector("#currentlyworking")
let checkboxoutput = document.querySelectorAll("#checkboxoutput")

checkboxoutput.forEach(function(dets){
    dets.textContent = "";
})

currentlyworkinginput.addEventListener("change",function(){
    checkboxoutput.forEach(function(dets){
        if(currentlyworkinginput.checked){
            dets.textContent = "Currently Working";
        }else{
            dets.textContent = "";
        }
    })
});

let respinput = document.querySelector("#Resp")
let respoutput = document.querySelectorAll("#workdesoutput")

respinput.addEventListener("input",function(){
    respoutput.forEach(function(dets){
        dets.textContent = respinput.value;
    })
});

let downloadbtn = document.querySelector("#downloadpdf")

downloadbtn.addEventListener("click",function(){
    window.print();
});

let templatechangebtn = document.querySelector("#templatechange")
let template1 = document.querySelector("#template1")
let template2 = document.querySelector("#template2")

templatechangebtn.addEventListener("click",function(){
    if(template1.hidden){
        template1.hidden = false;
        template2.hidden = true;
    }else{
        template1.hidden = true;
        template2.hidden = false;
    }
});

let addnumberbtn = document.querySelector("#contact button")
let contactdiv = document.querySelector("#contact")
let mobilecount = 1

addnumberbtn.addEventListener("click",function(e){
    e.preventDefault();
    mobilecount++;

    let newfield = document.createElement("div");
    newfield.className = "details1 extra-number";
    newfield.innerHTML = `
        <h5>Mobile number ${mobilecount}:</h5>
        <input required type="text" placeholder="Mobile number">
        <button type="button">Remove</button>
    `;
    let firstmobile = contactdiv.querySelector(".details1");
    firstmobile.after(newfield);

    let newinput = newfield.querySelector("input");
    let removebtn = newfield.querySelector("button");

    let t1num = document.createElement("h4");
    t1num.textContent = "Mobile Number";
    document.querySelector("#template1 #PerDet #number").after(t1num);

    let t2num = document.createElement("h4");
    t2num.textContent = "Mobile Number";
    document.querySelector("#template2 #cont #number").after(t2num);

    newinput.addEventListener("input",function(){
        t1num.textContent = newinput.value;
        t2num.textContent = newinput.value;
    });

    removebtn.addEventListener("click",function(){
        newfield.remove();
        t1num.remove();
        t2num.remove();
    });
});

let addedubtn = document.querySelector(".Education button")
let edudiv = document.querySelector(".Education")

addedubtn.addEventListener("click",function(e){
    e.preventDefault();

    let wrapper = document.createElement("div");
    wrapper.className = "extra-edu";
    wrapper.innerHTML = `
        <br>
        <div class="details1">
            <h5>Institute :</h5>
            <input required type="text" placeholder="Institute Name">
        </div>
        <div class="details1">
            <h5>Course :</h5>
            <input required type="text" placeholder="Course">
        </div>
        <div class="details1">
            <h5>Year :</h5>
            <input required type="text" placeholder="Year">
        </div>
        <div class="details1">
            <h5>CGPA/Percentage :</h5>
            <input required type="text" placeholder="CGPA">
        </div>
        <button type="button" class="details1">Remove</button>
    `;
    edudiv.insertBefore(wrapper, addedubtn);

    let removebtn = wrapper.querySelector("button");
    let inputs = wrapper.querySelectorAll("input");
    let instin = inputs[0];
    let coursein = inputs[1];
    let yearin = inputs[2];
    let cgpain = inputs[3];

    let t1inst = document.createElement("div");
    t1inst.className = "inst";
    t1inst.innerHTML = `
        <div id="part1">
            <h3>Institute Name</h3>
            <h4>Course</h4>
        </div>
        <div id="part2">
            <h4>Year</h4>
            <h4><b>CGPA</b></h4>
        </div>
    `;
    document.querySelector("#template1 #Edu").appendChild(t1inst);

    let t1h3 = t1inst.querySelector("#part1 h3");
    let t1course = t1inst.querySelector("#part1 h4");
    let t1year = t1inst.querySelectorAll("#part2 h4")[0];
    let t1cgpa = t1inst.querySelectorAll("#part2 h4")[1];

    let t2ed = document.querySelector("#template2 #ed");
    let t2br = document.createElement("br");
    let t2inst = document.createElement("h4");
    t2inst.textContent = "Institute Name";
    let t2course = document.createElement("h4");
    t2course.textContent = "course name";
    let t2cgpa = document.createElement("h4");
    t2cgpa.textContent = "Cgpa";
    let t2year = document.createElement("h4");
    t2year.textContent = "passout year";

    t2ed.append(t2br, t2inst, t2course, t2cgpa, t2year);

    instin.addEventListener("input",function(){
        t1h3.textContent = instin.value;
        t2inst.textContent = instin.value;
    });
    coursein.addEventListener("input",function(){
        t1course.textContent = coursein.value;
        t2course.textContent = coursein.value;
    });
    yearin.addEventListener("input",function(){
        t1year.textContent = yearin.value;
        t2year.textContent = yearin.value;
    });
    cgpain.addEventListener("input",function(){
        t1cgpa.textContent = cgpain.value;
        t2cgpa.textContent = cgpain.value;
    });

    removebtn.addEventListener("click",function(){
        wrapper.remove();
        t1inst.remove();
        t2br.remove();
        t2inst.remove();
        t2course.remove();
        t2cgpa.remove();
        t2year.remove();
    });
});

let addskillsbtn = document.querySelector(".Skills button")
let skillsdiv = document.querySelector(".Skills")

addskillsbtn.addEventListener("click",function(e){
    e.preventDefault();

    let wrapper = document.createElement("div");
    wrapper.className = "extra-skills";
    wrapper.innerHTML = `
        <br>
        <div class="details1">
            <h5>Core Skills :</h5>
            <textarea required placeholder="eg. Marketing,Accounting,Design"></textarea>
        </div>
        <div class="details1">
            <h5> Tools/Software known:</h5>
            <textarea required placeholder="eg. Git,Excel,etc."></textarea>
        </div>
        <div class="details1">
            <h5>Languages known :</h5>
            <input required type="text" placeholder="eg. English,hindi,etc.">
        </div>
        <div class="details1">
            <h5>Soft Skills :</h5>
            <input required type="text" placeholder="eg. Communications, Teamwork">
        </div>
        <button type="button" class="details1">Remove</button>
    `;
    skillsdiv.insertBefore(wrapper, addskillsbtn);

    let removebtn = wrapper.querySelector("button");
    let textareas = wrapper.querySelectorAll("textarea");
    let inputs = wrapper.querySelectorAll("input");
    let corein = textareas[0];
    let toolsin = textareas[1];
    let langin = inputs[0];
    let softin = inputs[1];

    let t1skills = document.querySelector("#template1 #Skills");
    let t1br = document.createElement("br");
    let t1core = document.createElement("h4");
    t1core.textContent = "Core Skills :";
    let t1tools = document.createElement("h4");
    t1tools.textContent = "Tools/Software known :";
    let t1lang = document.createElement("h4");
    t1lang.textContent = "Languages Known:";
    let t1soft = document.createElement("h4");
    t1soft.textContent = "Soft Skills :";
    t1skills.append(t1br, t1core, t1tools, t1lang, t1soft);

    let t2skills = document.querySelector("#template2 #Skills");
    let t2br = document.createElement("br");
    let t2core = document.createElement("h4");
    t2core.textContent = "Core skills";
    let t2tools = document.createElement("h4");
    t2tools.textContent = "Tools/Software known";
    let t2lang = document.createElement("h4");
    t2lang.textContent = "Languages Known";
    let t2soft = document.createElement("h4");
    t2soft.textContent = "soft skills";
    t2skills.append(t2br, t2core, t2tools, t2lang, t2soft);

    corein.addEventListener("input",function(){
        t1core.textContent = "Core Skills : " + corein.value;
        t2core.textContent = "Core Skills : " + corein.value;
    });
    toolsin.addEventListener("input",function(){
        t1tools.textContent = "Tools/Software known : " + toolsin.value;
        t2tools.textContent = "Tools/Software known : " + toolsin.value;
    });
    langin.addEventListener("input",function(){
        t1lang.textContent = "Languages Known : " + langin.value;
        t2lang.textContent = "Languages Known : " + langin.value;
    });
    softin.addEventListener("input",function(){
        t1soft.textContent = "Soft Skills : " + softin.value;
        t2soft.textContent = "Soft Skills : " + softin.value;
    });

    removebtn.addEventListener("click",function(){
        wrapper.remove();
        t1br.remove();
        t1core.remove();
        t1tools.remove();
        t1lang.remove();
        t1soft.remove();
        t2br.remove();
        t2core.remove();
        t2tools.remove();
        t2lang.remove();
        t2soft.remove();
    });
});

let addprojectbtn = document.querySelector(".Projects button")
let projectsdiv = document.querySelector(".Projects")

addprojectbtn.addEventListener("click",function(e){
    e.preventDefault();

    let wrapper = document.createElement("div");
    wrapper.className = "extra-project";
    wrapper.innerHTML = `
        <br>
        <div class="details1">
            <h5>Project Name :</h5>
            <input required type="text" placeholder="Project Name">
        </div>
        <div class="details1">
            <h5>Project Description :</h5>
            <input required type="text" placeholder="Project Description">
        </div>
        <div class="details1">
            <h5>Technologies Used :</h5>
            <input required type="text" placeholder="Used Technologies">
        </div>
        <div class="details1">
            <h5>Project Live Link :</h5>
            <input type="url" placeholder="Project Link">
        </div>
        <div class="details1">
            <h5>Github Link :</h5>
            <input type="url" placeholder="Github repo Link">
        </div>
        <button type="button" class="details1">Remove</button>
    `;
    projectsdiv.insertBefore(wrapper, addprojectbtn);

    let removebtn = wrapper.querySelector("button");
    let inputs = wrapper.querySelectorAll("input");
    let pnamein = inputs[0];
    let pdesin = inputs[1];
    let techin = inputs[2];
    let livein = inputs[3];
    let gitin = inputs[4];

    let t1projects = document.querySelector("#template1 #Projects");
    let newproj = document.createElement("div");
    newproj.innerHTML = `
        <br>
        <div id="pname">
            <strong><h3 class="bold">Project name</h3></strong>
        </div>
        <div id="pdetails">
            <h4>Technologies used</h4>
            <h4>Project Description</h4>
            <a href="">Project Github link</a>
            <br>
            <a href="">Project Live Link</a>
        </div>
    `;
    t1projects.appendChild(newproj);

    let t1pname = newproj.querySelector("#pname h3");
    let t1tech = newproj.querySelectorAll("#pdetails h4")[0];
    let t1des = newproj.querySelectorAll("#pdetails h4")[1];
    let t1git = newproj.querySelectorAll("#pdetails a")[0];
    let t1live = newproj.querySelectorAll("#pdetails a")[1];

    pnamein.addEventListener("input",function(){
        t1pname.textContent = pnamein.value;
    });
    pdesin.addEventListener("input",function(){
        t1des.textContent = pdesin.value;
    });
    techin.addEventListener("input",function(){
        t1tech.textContent = "Technologies Used : " + techin.value;
    });
    livein.addEventListener("input",function(){
        let url = livein.value;
        if(url !== "" && !url.startsWith("http://") && !url.startsWith("https://")){
            url = "https://" + url;
        }
        t1live.href = url;
    });
    gitin.addEventListener("input",function(){
        let url = gitin.value;
        if(url !== "" && !url.startsWith("http://") && !url.startsWith("https://")){
            url = "https://" + url;
        }
        t1git.href = url;
    });

    removebtn.addEventListener("click",function(){
        wrapper.remove();
        newproj.remove();
    });
});

let addexpbtn = document.querySelector("#Experience button")
let expdiv = document.querySelector("#Experience")

addexpbtn.addEventListener("click",function(e){
    e.preventDefault();

    let wrapper = document.createElement("div");
    wrapper.className = "extra-exp";
    wrapper.innerHTML = `
        <br>
        <div class="details1">
            <h5>Organization / Company Name :</h5>
            <input type="text" placeholder="Organization">
        </div>
        <div class="details1">
            <h5>Job Title / Role :</h5>
            <input type="text" placeholder="Job title">
        </div>
        <div class="details1">
            <h5>Employment Type :</h5>
            <input type="text" placeholder="Internship, Full-time, Part-Time, Freelance, Remote">
        </div>
        <div class="details1">
            <h5>Location :</h5>
            <input required type="text" placeholder="Location">
        </div>
        <div class="details1">
            <h5>Start Date :</h5>
            <input required type="text" placeholder="eg. 26/02/2026">
        </div>
        <div class="details1">
            <h5>End Date :</h5>
            <input required type="text" placeholder="eg. 26/08/2026">
        </div>
        <div class="details1">
            <h5>Currently working here :</h5>
            <input type="checkbox">
        </div>
        <div class="details1">
            <h5>Work Description</h5>
            <textarea placeholder="Work Desccription"></textarea>
        </div>
        <button type="button" class="details1">Remove</button>
    `;
    expdiv.insertBefore(wrapper, addexpbtn);

    let removebtn = wrapper.querySelector("button");
    let inputs = wrapper.querySelectorAll("input");
    let companyin = inputs[0];
    let rolein = inputs[1];
    let etypein = inputs[2];
    let startin = inputs[4];
    let endin = inputs[5];
    let workingin = inputs[6];
    let respin = wrapper.querySelector("textarea");

    let t1exp = document.querySelector("#template1 #exp");
    let newt1exp = document.createElement("div");
    newt1exp.innerHTML = `
        <br>
        <div id="up">
            <div id="part1">
                <h3>Company Name</h3>
                <h5>Job title</h5>
                <h5>Employment Type</h5>
            </div>
            <div id="part2">
                <h5>start date - end date</h5>
                <h5></h5>
            </div>
        </div>
        <br>
        <div id="bottom">
            <h4>Work Description</h4>
        </div>
    `;
    t1exp.appendChild(newt1exp);

    let t1comp = newt1exp.querySelector("#part1 h3");
    let t1role = newt1exp.querySelectorAll("#part1 h5")[0];
    let t1etype = newt1exp.querySelectorAll("#part1 h5")[1];
    let t1stend = newt1exp.querySelectorAll("#part2 h5")[0];
    let t1check = newt1exp.querySelectorAll("#part2 h5")[1];
    let t1desc = newt1exp.querySelector("#bottom h4");

    let t2exp = document.getElementById("Work Experience");
    let t2br1 = document.createElement("br");
    let t2comp = document.createElement("h4");
    t2comp.className = "bold";
    t2comp.textContent = "Company name";
    let t2role = document.createElement("h5");
    t2role.textContent = "Job Title";
    let t2etype = document.createElement("h5");
    t2etype.textContent = "Employment Type";
    let t2stend = document.createElement("h5");
    t2stend.textContent = "start - end";
    let t2br2 = document.createElement("br");
    let t2desc = document.createElement("h4");
    t2desc.textContent = "Job description";

    t2exp.append(t2br1, t2comp, t2role, t2etype, t2stend, t2br2, t2desc);

    companyin.addEventListener("input",function(){
        t1comp.textContent = companyin.value;
        t2comp.textContent = companyin.value;
    });
    rolein.addEventListener("input",function(){
        t1role.textContent = rolein.value;
        t2role.textContent = rolein.value;
    });
    etypein.addEventListener("input",function(){
        t1etype.textContent = etypein.value;
        t2etype.textContent = etypein.value;
    });
    startin.addEventListener("input",function(){
        t1stend.textContent = startin.value + " - " + endin.value;
        t2stend.textContent = startin.value + " - " + endin.value;
    });
    endin.addEventListener("input",function(){
        t1stend.textContent = startin.value + " - " + endin.value;
        t2stend.textContent = startin.value + " - " + endin.value;
    });
    workingin.addEventListener("change",function(){
        if(workingin.checked){
            t1check.textContent = "Currently Working";
        }else{
            t1check.textContent = "";
        }
    });
    respin.addEventListener("input",function(){
        t1desc.textContent = respin.value;
        t2desc.textContent = respin.value;
    });

    removebtn.addEventListener("click",function(){
        wrapper.remove();
        newt1exp.remove();
        t2br1.remove();
        t2comp.remove();
        t2role.remove();
        t2etype.remove();
        t2stend.remove();
        t2br2.remove();
        t2desc.remove();
    });
});

let removenumberbtn = document.querySelector("#removenumber")

if(removenumberbtn){
    removenumberbtn.addEventListener("click",function(){
        let extranums = document.querySelectorAll(".extra-number");
        if(extranums.length > 0){
            let last = extranums[extranums.length - 1];
            let btn = last.querySelector("button");
            btn.click();
        }
    });
}

let removeedubtn = document.querySelector("#removeedu")

if(removeedubtn){
    removeedubtn.addEventListener("click",function(){
        let extraedus = document.querySelectorAll(".extra-edu");
        if(extraedus.length > 0){
            let last = extraedus[extraedus.length - 1];
            let btn = last.querySelector("button");
            btn.click();
        }
    });
}

let removeskillsbtn = document.querySelector("#removeskills")

if(removeskillsbtn){
    removeskillsbtn.addEventListener("click",function(){
        let extraskills = document.querySelectorAll(".extra-skills");
        if(extraskills.length > 0){
            let last = extraskills[extraskills.length - 1];
            let btn = last.querySelector("button");
            btn.click();
        }
    });
}

let removeprojectbtn = document.querySelector("#removeproject")

if(removeprojectbtn){
    removeprojectbtn.addEventListener("click",function(){
        let extraprojs = document.querySelectorAll(".extra-project");
        if(extraprojs.length > 0){
            let last = extraprojs[extraprojs.length - 1];
            let btn = last.querySelector("button");
            btn.click();
        }
    });
}

let removeexpbtn = document.querySelector("#removeexp")

if(removeexpbtn){
    removeexpbtn.addEventListener("click",function(){
        let extraexps = document.querySelectorAll(".extra-exp");
        if(extraexps.length > 0){
            let last = extraexps[extraexps.length - 1];
            let btn = last.querySelector("button");
            btn.click();
        }
    });
}

let form = document.querySelector(".form");

function saveFormData(){
    let allInputs = form.querySelectorAll("input[id], textarea[id]");
    allInputs.forEach(function(item){
        if(item.type === "checkbox"){
            localStorage.setItem(item.id, item.checked);
        }else{
            localStorage.setItem(item.id, item.value);
        }
    });

    let extraNums = [];
    document.querySelectorAll(".extra-number input").forEach(function(inp){
        extraNums.push(inp.value);
    });
    localStorage.setItem("extraNums", JSON.stringify(extraNums));

    let extraEdus = [];
    document.querySelectorAll(".extra-edu").forEach(function(box){
        let inputs = box.querySelectorAll("input");
        extraEdus.push([inputs[0].value, inputs[1].value, inputs[2].value, inputs[3].value]);
    });
    localStorage.setItem("extraEdus", JSON.stringify(extraEdus));

    let extraSkills = [];
    document.querySelectorAll(".extra-skills").forEach(function(box){
        let textareas = box.querySelectorAll("textarea");
        let inputs = box.querySelectorAll("input");
        extraSkills.push([textareas[0].value, textareas[1].value, inputs[0].value, inputs[1].value]);
    });
    localStorage.setItem("extraSkills", JSON.stringify(extraSkills));

    let extraProjs = [];
    document.querySelectorAll(".extra-project").forEach(function(box){
        let inputs = box.querySelectorAll("input");
        extraProjs.push([inputs[0].value, inputs[1].value, inputs[2].value, inputs[3].value, inputs[4].value]);
    });
    localStorage.setItem("extraProjs", JSON.stringify(extraProjs));

    let extraExps = [];
    document.querySelectorAll(".extra-exp").forEach(function(box){
        let inputs = box.querySelectorAll("input");
        let resp = box.querySelector("textarea");
        extraExps.push([inputs[0].value, inputs[1].value, inputs[2].value, inputs[3].value, inputs[4].value, inputs[5].value, inputs[6].checked, resp.value]);
    });
    localStorage.setItem("extraExps", JSON.stringify(extraExps));
}

form.addEventListener("input", saveFormData);
form.addEventListener("change", saveFormData);
form.addEventListener("click", function(e){
    if(e.target.tagName === "BUTTON"){
        saveFormData();
        let savedAccent = localStorage.getItem("accentColor");
        if(savedAccent){
            applyAccent(savedAccent);
        }
    }
});

templatechangebtn.addEventListener("click",function(){
    if(template1.hidden){
        localStorage.setItem("activeTemplate", "template2");
    }else{
        localStorage.setItem("activeTemplate", "template1");
    }
});

function loadFormData(){
    let savedTemplate = localStorage.getItem("activeTemplate");
    if(savedTemplate === "template1"){
        template1.hidden = false;
        template2.hidden = true;
    }else if(savedTemplate === "template2"){
        template1.hidden = true;
        template2.hidden = false;
    }

    let allInputs = form.querySelectorAll("input[id], textarea[id]");
    allInputs.forEach(function(item){
        let saved = localStorage.getItem(item.id);
        if(saved !== null){
            if(item.type === "checkbox"){
                item.checked = (saved === "true");
                item.dispatchEvent(new Event("change"));
            }else{
                item.value = saved;
                item.dispatchEvent(new Event("input"));
            }
        }
    });

    let extraNums = JSON.parse(localStorage.getItem("extraNums") || "[]");
    extraNums.forEach(function(val){
        addnumberbtn.click();
        let all = document.querySelectorAll(".extra-number input");
        let last = all[0];
        last.value = val;
        last.dispatchEvent(new Event("input"));
    });

    let extraEdus = JSON.parse(localStorage.getItem("extraEdus") || "[]");
    extraEdus.forEach(function(vals){
        addedubtn.click();
        let all = document.querySelectorAll(".extra-edu");
        let last = all[all.length - 1];
        let inputs = last.querySelectorAll("input");
        inputs[0].value = vals[0];
        inputs[1].value = vals[1];
        inputs[2].value = vals[2];
        inputs[3].value = vals[3];
        inputs.forEach(function(inp){ inp.dispatchEvent(new Event("input")); });
    });

    let extraSkills = JSON.parse(localStorage.getItem("extraSkills") || "[]");
    extraSkills.forEach(function(vals){
        addskillsbtn.click();
        let all = document.querySelectorAll(".extra-skills");
        let last = all[all.length - 1];
        let textareas = last.querySelectorAll("textarea");
        let inputs = last.querySelectorAll("input");
        textareas[0].value = vals[0];
        textareas[1].value = vals[1];
        inputs[0].value = vals[2];
        inputs[1].value = vals[3];
        textareas[0].dispatchEvent(new Event("input"));
        textareas[1].dispatchEvent(new Event("input"));
        inputs[0].dispatchEvent(new Event("input"));
        inputs[1].dispatchEvent(new Event("input"));
    });

    let extraProjs = JSON.parse(localStorage.getItem("extraProjs") || "[]");
    extraProjs.forEach(function(vals){
        addprojectbtn.click();
        let all = document.querySelectorAll(".extra-project");
        let last = all[all.length - 1];
        let inputs = last.querySelectorAll("input");
        inputs[0].value = vals[0];
        inputs[1].value = vals[1];
        inputs[2].value = vals[2];
        inputs[3].value = vals[3];
        inputs[4].value = vals[4];
        inputs.forEach(function(inp){ inp.dispatchEvent(new Event("input")); });
    });

    let extraExps = JSON.parse(localStorage.getItem("extraExps") || "[]");
    extraExps.forEach(function(vals){
        addexpbtn.click();
        let all = document.querySelectorAll(".extra-exp");
        let last = all[all.length - 1];
        let inputs = last.querySelectorAll("input");
        let resp = last.querySelector("textarea");
        inputs[0].value = vals[0];
        inputs[1].value = vals[1];
        inputs[2].value = vals[2];
        inputs[3].value = vals[3];
        inputs[4].value = vals[4];
        inputs[5].value = vals[5];
        inputs[6].checked = vals[6];
        resp.value = vals[7];
        inputs.forEach(function(inp){ inp.dispatchEvent(new Event("input")); });
        inputs[6].dispatchEvent(new Event("change"));
        resp.dispatchEvent(new Event("input"));
    });
}

loadFormData();

let accentcolor = document.querySelector("#accentcolor");
let fontselect = document.querySelector("#fontselect");
let fontsizeselect = document.querySelector("#fontsizeselect");

function applyAccent(color){
    let headings = document.querySelectorAll("#template1 h2, #template1 h3, #template2 h2, #template2 h3");
    headings.forEach(function(h){
        h.style.color = color;
    });
    let lines = document.querySelectorAll("#template1 .line1, #template2 .line1");
    lines.forEach(function(line){
        line.style.borderTopColor = color;
    });
    let links = document.querySelectorAll("#template1 a, #template2 a");
    links.forEach(function(link){
        link.style.color = color;
    });
}

accentcolor.addEventListener("input",function(){
    applyAccent(accentcolor.value);
    localStorage.setItem("accentColor", accentcolor.value);
});

fontselect.addEventListener("change",function(){
    template1.style.fontFamily = fontselect.value;
    template2.style.fontFamily = fontselect.value;
    localStorage.setItem("fontFamily", fontselect.value);
});

fontsizeselect.addEventListener("change",function(){
    template1.style.fontSize = fontsizeselect.value;
    template2.style.fontSize = fontsizeselect.value;
    localStorage.setItem("fontSize", fontsizeselect.value);
});

let savedAccent = localStorage.getItem("accentColor");
if(savedAccent){
    accentcolor.value = savedAccent;
    applyAccent(savedAccent);
}

let savedFont = localStorage.getItem("fontFamily");
if(savedFont){
    fontselect.value = savedFont;
    template1.style.fontFamily = savedFont;
    template2.style.fontFamily = savedFont;
}

let savedSize = localStorage.getItem("fontSize");
if(savedSize){
    fontsizeselect.value = savedSize;
    template1.style.fontSize = savedSize;
    template2.style.fontSize = savedSize;
}
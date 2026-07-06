
let tabs = [];


let activeTabId = null;


const tabBar = document.getElementById("tabBar");
const contentArea = document.getElementById("contentArea");
const addTabBtn = document.getElementById("addTabBtn");


addTabBtn.addEventListener("click", addTab);


function addTab(){

    const number = tabs.length + 1;

    const newTab = {

        id: Date.now(),

        name: "Tab " + number,

        content: "<p>Content for Tab " + number + "</p>"

    };

    tabs.push(newTab);

    saveTabs();

    renderTabs();

    switchTab(newTab.id);

}


function renderTabs(){

    tabBar.innerHTML = "";
    contentArea.innerHTML = "";

    if(tabs.length === 0){

        contentArea.innerHTML =
        "<p>No tabs available. Click 'Add Tab' to create one.</p>";

        return;

    }

    tabs.forEach(function(tab){

        const tabBtn = document.createElement("div");

        tabBtn.classList.add("tab-btn");

        tabBtn.dataset.tabId = tab.id;

        if(tab.id === activeTabId){
            tabBtn.classList.add("active");
        }

        const name = document.createElement("span");
        name.textContent = tab.name;

        const rename = document.createElement("span");
        rename.textContent = " ✏";
        rename.classList.add("rename-btn");

        const remove = document.createElement("span");
        remove.textContent = " ✖";
        remove.classList.add("delete-btn");

        tabBtn.appendChild(name);
        tabBtn.appendChild(rename);
        tabBtn.appendChild(remove);

        tabBar.appendChild(tabBtn);

    });

    const currentTab = tabs.find(function(tab){

        return tab.id === activeTabId;

    });

    if(currentTab){

        contentArea.innerHTML = currentTab.content;

    }

}


tabBar.addEventListener("click", function(event){

    const tabButton = event.target.parentElement;

    if(!tabButton.dataset.tabId){
        return;
    }

    const tabId = Number(tabButton.dataset.tabId);

    if(event.target.classList.contains("rename-btn")){

        const newName = prompt("Enter new tab name");

        renameTab(tabId,newName);

    }

    else if(event.target.classList.contains("delete-btn")){

        deleteTab(tabId);

    }

    else{

        switchTab(tabId);

    }

});


function switchTab(tabId){

    activeTabId = tabId;

    renderTabs();

}


function renameTab(tabId,newName){

    if(newName === null){

        return;

    }

    if(newName.trim() === ""){

        return;

    }

    tabs.forEach(function(tab){

        if(tab.id === tabId){

            tab.name = newName;

        }

    });

    saveTabs();

    renderTabs();

}


function deleteTab(tabId){

    tabs = tabs.filter(function(tab){

        return tab.id !== tabId;

    });

    saveTabs();

    if(tabs.length > 0){

        activeTabId = tabs[0].id;

    }
    else{

        activeTabId = null;

    }

    renderTabs();

}


function saveTabs(){

    localStorage.setItem("tabsData",JSON.stringify(tabs));

}


function loadTabs(){

    const savedTabs = localStorage.getItem("tabsData");

    if(savedTabs){

        tabs = JSON.parse(savedTabs);

    }
    else{

        tabs = [

            {

                id: Date.now(),

                name:"Home",

                content:"<h2>Welcome</h2><p>Welcome to the dashboard!</p>"

            }

        ];

    }

    activeTabId = tabs[0].id;

    renderTabs();

}


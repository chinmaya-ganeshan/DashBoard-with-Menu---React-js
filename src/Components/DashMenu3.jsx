import React, { useState, useEffect, useRef } from "react";
import './DashMenu.css'
import menuBar from './Images/menuBar.png'
import searchIcon from './Images/searchIcon.png'
import whiteBlock from './Images/whiteBlock.png'
import user from './Images/user.png'
import message from './Images/message.png'
import pieChart from './Images/pieChart.png'
import cart from './Images/cart.png'
import saved from './Images/saved.png'
import setting from './Images/setting.png'
import logout from './Images/logout.png'
import CIM01 from "./CIM01";
import BTDSCAN from "./BTDSCAN";
import STDCIF from "./STDCIF";
import B8053 from "./B8053";
import CIM02 from "./CIM02";
import CIM03 from "./CIM03";

const DashMenu3 = () => {

    const json = {
        "A": "BTDSCAN",
        "B": "STDCIF",
        "C": "B8053",
        "D": "CIM01",
        "E": "CIM02",
        "F": "CIM03"
    }

    const [isVisible, setIsVisible] = useState(true);
    const [isVisibleSmall, setIsVisibleSmall] = useState(false);
    const [isVisibleWidgets, setIsVisibleWidgets] = useState(false);
    const [isVisisbleView, setIsVisisbleView] = useState(false);


    const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedHeading, setSelectedHeading] = useState('');
    const [array, setArray] = useState(null);




    const [isVisible2, setIsVisible2] = useState(false);
    const [isVisible3, setIsVisible3] = useState(false);
    const [isVisible4, setIsVisible4] = useState(false);
    const [isVisible5, setIsVisible5] = useState(false);
    const [isVisible6, setIsVisible6] = useState(false);
    const [isVisible7, setIsVisible7] = useState(false);
    const [isVisible8, setIsVisible8] = useState(false);
    const [isVisible9, setIsVisible9] = useState(false);
    const [isVisible10, setIsVisible10] = useState(false);
    const [isVisible92, setIsVisible92] = useState(false);
    const [isVisible93, setIsVisible93] = useState(false);

    const toggleVisibility2 = () => {
        setIsVisible2(!isVisible2);
    };
    const toggleVisibility3 = () => {
        setIsVisible2(false);
    };


    const toggleVisibility4 = () => {
        setIsVisible3(!isVisible2);
    };
    const toggleVisibility5 = () => {
        setIsVisible3(false);
    };

    const toggleVisibility6 = () => {
        setIsVisible4(!isVisible2);
    };
    const toggleVisibility7 = () => {
        setIsVisible4(false);
    };


    const toggleVisibility8 = () => {
        setIsVisible5(!isVisible2);
    };
    const toggleVisibility9 = () => {
        setIsVisible5(false);
    };


    const toggleVisibility10 = () => {
        setIsVisible6(!isVisible2);
    };
    const toggleVisibility11 = () => {
        setIsVisible6(false);
    };

    const toggleVisibility12 = () => {
        setIsVisible7(!isVisible2);
    };
    const toggleVisibility13 = () => {
        setIsVisible7(false);
    };

    const toggleVisibility14 = () => {
        setIsVisible8(!isVisible2);
    };
    const toggleVisibility15 = () => {
        setIsVisible8(false);
    };


    const toggleVisibility16 = () => {
        setIsVisible9(!isVisible2);
    };
    const toggleVisibility17 = () => {
        setIsVisible9(false);
    };

    const toggleVisibility18 = () => {
        setIsVisible10(!isVisible2);
    };
    const toggleVisibility19 = () => {
        setIsVisible10(false);
    };

    const toggleVisibility20 = () => {
        setIsVisible92(!isVisible92);
    };
    const toggleVisibility21 = () => {
        setIsVisible92(false);
    };

    const toggleVisibility22 = () => {
        setIsVisible93(!isVisible93);
    };
    const toggleVisibility23 = () => {
        setIsVisible93(false);
    };

    const toggleVisibility = () => {
        setIsVisible(true);
        setIsVisibleSmall(false);
        const vari = document.getElementById("divDash");
        vari.style.left = "300px"
    };

    const toggleVisibilitySmall = () => {
        setIsVisible(false);
        setIsVisibleSmall(true);
        const vari = document.getElementById("divDash");
        vari.style.left = "100px"
    };

    const toggleVisibilitywidgets = () => {
        setIsVisibleWidgets(true);
        setIsVisible(false);
        const vari = document.getElementById("divDash");
        vari.style.color = "transparent"


    };

    const toggleVisibilityClose = () => {
        setIsVisibleWidgets(false);
        setIsVisible(true);
        const vari = document.getElementById("divDash");
        vari.style.color = "black"

    };

    const toggleVisibilityViewClose = () => {
        setIsVisisbleView(false);
        setIsVisible(true);
        const vari = document.getElementById("divDash");
        vari.style.color = "black";
        window.location.reload();

    }

    const handleCheckboxChange = (checkboxId) => {
        setIsVisible(false);
        setIsVisibleSmall(false);
        if (!document.getElementsByClassName("checks").checked) {
            const vari = document.getElementById("divAppend");
            vari.innerText = "";
        }

        setSelectedCheckboxes((prev) => {
            if (prev.includes(checkboxId)) {
                return prev.filter(id => id !== checkboxId);
            } else {
                return [...prev, checkboxId];
            }
        });
    };

    // const viewClick = () => {

    //     if (selectedCheckboxes.length === 0) {
    //         alert("No Check Box is Clicked :(");
    //         setSelectedHeading('');
    //         setArray(null);
    //         return;
    //     }

    //     setIsVisisbleView(true)
    //     setIsVisibleWidgets(false);

    //     setCurrentIndex(0);
    //     const indexMap = {
    //         checkOne: 0,
    //         checkTwo: 1,
    //         checkThree: 2,
    //         checkFour: 3,
    //         checkFive: 4,
    //         checkSix: 5,
    //     };

    //     const index = indexMap[selectedCheckboxes[0]];
    //     const heading = Object.keys(json)[index];
    //     setSelectedHeading(heading);
    //     const components = [<BTDSCAN />, <STDCIF />, <B8053 />, <CIM01 />, <CIM02 />, <CIM03 />];
    //     setArray(components[index]);
    // };

    // const componentMap = {
    //     BTDSCAN: <BTDSCAN />,
    //     STDCIF: <STDCIF />,
    //     B8053: <B8053 />,
    //     CIM01: <CIM01 />,
    //     CIM02: <CIM02 />,
    //     CIM03: <CIM03 />
    // };



    const pages = require.context('.', false, /\.jsx$/);
    console.log("pages:::", pages);

    const componentMap = pages.keys().reduce((map, key) => {
        const Component = pages(key).default;
        console.log("Comp::::", Component.name);

        map[Component.name] = <Component key={Component.name} />;
        return map;
    }, {});

    console.log("componentMap:::", componentMap);











    // const viewClick = () => {
    //     if (selectedCheckboxes.length === 0) {
    //         alert("No Check Box is Clicked :(");
    //         setSelectedHeading('');
    //         setArray(null);
    //         return;
    //     }

    //     setIsVisisbleView(true);
    //     setIsVisibleWidgets(false);
    //     setCurrentIndex(0);

    //     const headingKeys = Object.keys(json);
    //     const firstSelected = selectedCheckboxes[0];


    //     const selectedIndex = selectedCheckboxes.findIndex(
    //         (key) => key === firstSelected
    //     );

    //     const heading = headingKeys[selectedIndex];
    //     setSelectedHeading(heading);

    //     const componentName = heading;
    //     const selectedComponent = componentMap[componentName];

    //     setArray(selectedComponent);
    // };


    //     const viewClick = () => {
    //   const container = document.querySelectorAll(".check"); // all checkboxes
    //   let arr = [];
    //   let labelMap = new Map();

    //   // Step 1: Get all checked checkbox IDs
    //   container.forEach((item) => {
    //     if (item.checked) {
    //       arr.push(item.id);
    //     }
    //   });

    //   // Step 2: Map checkbox ID to its label text
    //   arr.forEach((id) => {
    //     const labelText = document.getElementById(id).parentElement.children[1].innerText;
    //     labelMap.set(id, labelText);
    //   });

    //   // If no checkbox is selected
    //   if (arr.length === 0) {
    //     alert("No Check Box is Clicked :(");
    //     setSelectedHeading('');
    //     setArray(null);
    //     return;
    //   }

    //   // Proceed to show view mode
    //   setIsVisisbleView(true);
    //   setIsVisibleWidgets(false);
    //   setCurrentIndex(0);

    //   // Use the first selected item
    //   const selectedKey = arr[0]; // like "checkOne"
    //   const selectedLabel = labelMap.get(selectedKey); // like "A", "B", etc.

    //   setSelectedHeading(selectedLabel);
    //   setArray(componentMap[selectedKey]);
    // };


    ////////////

    // const viewClick = () => {
    //     const container = document.querySelectorAll(".checks");
    //     let arr = [];
    //     let labelMap = new Map();

    //     container.forEach((item) => {
    //         if (item.checked) {
    //             arr.push(item.id);
    //         }
    //     });

    //     console.log("Checked IDs:", arr);

    //     // arr.forEach((id) => {
    //     //     const labelText = document.getElementById(id).parentElement.children[0].innerText;
    //     //     labelMap.set(id, labelText);
    //     // });


    //     arr.forEach((id) => {
    //         const element = document.getElementById(id);
    //         if (element && element.parentElement && element.parentElement.children.length > 0) {
    //             const labelText = element.parentElement.children[0].innerText;
    //             labelMap.set(id, labelText);
    //         } else {
    //             console.error("Element  not found");
    //         }
    //     });



    //     console.log("Label Map:", labelMap);

    //     if (arr.length === 0) {
    //         alert("No Check Box is Clicked :(");
    //         setSelectedHeading('');
    //         setArray(null);
    //         return;
    //     }

    //     setIsVisisbleView(true);
    //     setIsVisibleWidgets(false);
    //     setCurrentIndex(0);

    //     const selectedKey = arr[0];
    //     const selectedLabel = labelMap.get(selectedKey);

    //     console.log("Selected Key:", selectedKey);
    //     console.log("Selected Label:", selectedLabel);
    //     console.log("Component:", componentMap[selectedKey]);

    //     setSelectedHeading(selectedLabel);
    //     // setArray(componentMap[selectedKey]);
    //     setArray(componentMap[selectedKey]);
    // };




    // const viewClick = () => {
    //     const container = document.querySelectorAll(".checks");
    //     let arr = [];
    //     let labelMap = new Map();

    //     container.forEach((item) => {
    //         if (item.checked) {
    //             arr.push(item.id);
    //         }
    //     });

    //     arr.forEach((id) => {
    //         const element = document.getElementById(id);
    //         if (element && element.parentElement && element.parentElement.children.length > 0) {
    //             const labelText = element.parentElement.children[0].innerText;
    //             labelMap.set(id, labelText);
    //         }
    //     });

    //     if (arr.length === 0) {
    //         alert("No Check Box is Clicked :(");
    //         setSelectedHeading('');
    //         setArray(null);
    //         return;
    //     }

    //     setIsVisisbleView(true);
    //     setIsVisibleWidgets(false);
    //     setCurrentIndex(0);

    //     const selectedKey = arr[0];
    //     const selectedLabel = labelMap.get(selectedKey);
    //     const componentName = json[selectedLabel];
    //     const selectedComponent = componentMap[componentName];


    //     console.log("selected key : ", selectedKey);
    //     console.log("selected label : ", selectedLabel);
    //     console.log("component name : ", componentName);
    //     console.log("selected component : ", selectedComponent);


    //     setSelectedHeading(selectedLabel);
    //     setArray(selectedComponent);
    // };




    // const viewClick = () => {
    //     const container = document.querySelectorAll(".checks");
    //     let arr = [];
    //     let labelMap = new Map();

    //     container.forEach((item) => {
    //         if (item.checked) {
    //             arr.push(item.id);
    //         }
    //     });

    //     // arr.forEach((id) => {
    //     //     const element = document.getElementById(id);
    //     //     if (element && element.parentElement && element.parentElement.children.length > 0) {
    //     //         const labelText = element.parentElement.children[0].innerText;
    //     //         labelMap.set(id, labelText);
    //     //     }
    //     // });

    //     for (let i = 0;i<arr.length;i++){
    //        let data = document.getElementById(arr[i]).parentElement.children[i].innerText;
    //        labelMap.set(arr[i],data);
    //     }



    //     if (arr.length === 0) {
    //         alert("No Check Box is Clicked :(");
    //         setSelectedHeading('');
    //         setArray(null);
    //         return;
    //     }

    //     setIsVisisbleView(true);
    //     setIsVisibleWidgets(false);
    //     setCurrentIndex(0);

    //     const selectedKey = arr[0];
    //     const selectedLabel = labelMap.get(selectedKey);


    //     console.log("selected key : ", selectedKey);
    //     console.log("selected label : ", selectedLabel);

    //     if (!selectedLabel) {
    //         console.error("Selected label is undefined. Check the mapping logic.");
    //         return;
    //     }

    //     const componentName = json[selectedLabel];
    //     const selectedComponent = componentMap[componentName];


    //     console.log("component name : ", componentName);
    //     console.log("selected component : ", selectedComponent);

    //     if (!componentName || !selectedComponent) {
    //         console.error("Component name or selected component is undefined. Check the json and componentMap.");
    //         return;
    //     }

    //     setSelectedHeading(selectedLabel);
    //     setArray(selectedComponent);
    // };



    /////////////



    const viewClick = () => {

        const container = document.querySelectorAll(".checks");

        let arr = [];

        let labelMap = new Map();

        container.forEach((item) => {

            if (item.checked) {

                arr.push(item.id);

            }

        });

        for (let i = 0; i < arr.length; i++) {

            const checkboxElement = document.getElementById(arr[i]);

            if (checkboxElement && checkboxElement.parentElement && checkboxElement.parentElement.children.length > 1) {

                const data = checkboxElement.parentElement.children[1].innerText;

                labelMap.set(arr[i], data);

            }

        }

        if (arr.length === 0) {

            alert("No Check Box is Clicked :(");

            setSelectedHeading('');

            setArray(null);

            return;

        }

        setIsVisisbleView(true);

        setIsVisibleWidgets(false);

        setCurrentIndex(0);

        const selectedKey = arr[0];

        const selectedLabel = labelMap.get(selectedKey);

        console.log("selected key : ", selectedKey);

        console.log("selected label : ", selectedLabel);

        if (!selectedLabel) {

            console.error("Selected label is undefined. Check the mapping logic.");

            return;

        }

        const componentName = json[selectedLabel];

        const selectedComponent = componentMap[componentName];

        console.log("component name : ", componentName);

        console.log("selected component : ", selectedComponent);

        if (!componentName || !selectedComponent) {

            console.error("Component name or selected component is undefined. Check the json and componentMap.");

            return;

        }

        setSelectedHeading(selectedLabel);

        setArray(selectedComponent);

    };







    // const clickNext = () => {
    //     if (currentIndex < selectedCheckboxes.length - 1) {
    //         const newIndex = currentIndex + 1;
    //         setCurrentIndex(newIndex);

    //         const indexMap = {
    //             checkOne: 0,
    //             checkTwo: 1,
    //             checkThree: 2,
    //             checkFour: 3,
    //             checkFive: 4,
    //             checkSix: 5,
    //         };

    //         const index = indexMap[selectedCheckboxes[newIndex]];
    //         const heading = Object.keys(json)[index];
    //         setSelectedHeading(heading);
    //         const components = [<BTDSCAN />, <STDCIF />, <B8053 />, <CIM01 />, <CIM02 />, <CIM03 />];
    //         setArray(components[index]);
    //     }
    // };




    const clickNext = () => {
        const container = document.querySelectorAll(".checks");
        let arr = [];
        let labelMap = new Map();

        container.forEach((item) => {
            if (item.checked) {
                arr.push(item.id);
            }
        });

        for (let i = 0; i < arr.length; i++) {
            const checkboxElement = document.getElementById(arr[i]);
            if (
                checkboxElement &&
                checkboxElement.parentElement &&
                checkboxElement.parentElement.children.length > 1
            ) {
                const data = checkboxElement.parentElement.children[1].innerText;
                labelMap.set(arr[i], data);
            }
        }

        if (currentIndex < arr.length - 1) {
            const nextIndex = currentIndex + 1;
            const selectedLabel = labelMap.get(arr[nextIndex]);
            const componentName = json[selectedLabel];
            const selectedComponent = componentMap[componentName];

            setCurrentIndex(nextIndex);
            setSelectedHeading(selectedLabel);
            setArray(selectedComponent);
        }
    };






    // const clickPrevious = () => {
    //     if (currentIndex > 0) {
    //         const newIndex = currentIndex - 1;
    //         setCurrentIndex(newIndex);

    //         const indexMap = {
    //             checkOne: 0,
    //             checkTwo: 1,
    //             checkThree: 2,
    //             checkFour: 3,
    //             checkFive: 4,
    //             checkSix: 5,
    //         };

    //         const index = indexMap[selectedCheckboxes[newIndex]];
    //         const heading = Object.keys(json)[index];
    //         setSelectedHeading(heading);
    //         const components = [<BTDSCAN />, <STDCIF />, <B8053 />, <CIM01 />, <CIM02 />, <CIM03 />];
    //         setArray(components[index]);
    //     }
    // };




    const clickPrevious = () => {
        const container = document.querySelectorAll(".checks");
        let arr = [];
        let labelMap = new Map();

        container.forEach((item) => {
            if (item.checked) {
                arr.push(item.id);
            }
        });

        for (let i = 0; i < arr.length; i++) {
            const checkboxElement = document.getElementById(arr[i]);
            if (
                checkboxElement &&
                checkboxElement.parentElement &&
                checkboxElement.parentElement.children.length > 1
            ) {
                const data = checkboxElement.parentElement.children[1].innerText;
                labelMap.set(arr[i], data);
            }
        }

        if (currentIndex > 0) {
            const prevIndex = currentIndex - 1;
            const selectedLabel = labelMap.get(arr[prevIndex]);
            const componentName = json[selectedLabel];
            const selectedComponent = componentMap[componentName];

            setCurrentIndex(prevIndex);
            setSelectedHeading(selectedLabel);
            setArray(selectedComponent);
        }
    };










    const divRef = useRef(null);

    const handleClickOutside = (event) => {
        if (divRef.current && !divRef.current.contains(event.target)) {
            setIsVisible(false);
            setIsVisibleSmall(true);
            const vari = document.getElementById("divDash");
            vari.style.left = "100px";
        }
    };

    // useEffect(() => {
    //     document.addEventListener("mousedown", handleClickOutside);
    //     return () => {
    //         document.removeEventListener("mousedown", handleClickOutside);
    //         // viewClick();
    //     };

    // }, []);



    return (
        <div id="divMain">
            <div id="closeOpen" ref={divRef} style={{ display: isVisible ? 'block' : 'none' }}>
                <label htmlFor="menuBar" style={{ fontSize: '30px', position: 'relative', left: '35px' }}>Menu</label>
                <button id="menuBar" onClick={toggleVisibilitySmall}><img src={menuBar} alt="Menu Bar" id="imgMenuBar" /></button>
                <br /><br />
                <div id="searchInpBut">
                    <input type="text" placeholder="Search..." className="search-input" />
                    <button className="search-button"><img src={searchIcon} alt="search" id="imgSearchIcon" /></button>
                </div>
                <br />
                <div id="divDashboard" className="divBlockOne"><img src={whiteBlock} alt="Dash Board" id="imgDashBoard" /><label htmlFor="imgDashBoard" className="labels">DashBoard</label></div>
                <div id="divUser" className="divBlockOne"><img src={user} alt="user" id="imgUser" /><label htmlFor="imgUser" className="labels">User</label></div>
                <div id="divMessage" className="divBlockOne"><img src={message} alt="message" id="imgMessage" /><label htmlFor="imgMessage" className="labels">Message</label></div>
                <div id="divAnalytics" className="divBlockOne"><img src={pieChart} alt="piechart" id="imgAnalytics" /><label htmlFor="imgAnalytics" className="labels">Analytics</label></div>
                <div id="divOrder" className="divBlockOne"><img src={cart} alt="order" id="imgOrder" /><label htmlFor="imgOrder" className="labels">Order</label></div>
                <div id="divSaved" className="divBlockOne"><img src={saved} alt="saved" id="imgSaved" /><label htmlFor="imgSaved" className="labels">Saved</label></div>
                <div id="divSetting" className="divBlockOne"><img src={setting} alt="setting" id="imgSetting" /><label htmlFor="imgSetting" className="labels">Setting</label></div>
                <div id="divSetting" className="divBlockOne"><img src={setting} alt="setting" id="imgSetting" /><label htmlFor="imgSetting" className="labels">Setting</label></div>

                <div id="divWidget" className="divBlockOne1"><button id="buttonWidget" onClick={toggleVisibilitywidgets}>Add Widgets +</button></div>
                <br />
                <div id="divLogout" className="divBlockOne1"><label htmlFor="imgLogout" className="labels" id="logoutLaabel">Logout</label><img src={logout} alt="logout" id="imgLogout" /></div>
            </div>

            <div id="openClose" style={{ display: isVisibleSmall ? 'block' : 'none' }}>
                <button id="menuBar2" onClick={toggleVisibility}><img src={menuBar} alt="Menu Bar" id="imgMenuBar2" /></button>
                <img src={searchIcon} alt="search" id="imgSearchIcon2" onMouseOver={toggleVisibility2} onMouseLeave={toggleVisibility3} /> <input type="text" placeholder="Search..." id="search-input2" style={{ display: isVisible2 ? 'block' : 'none' }} />
                <img src={whiteBlock} alt="block" id="imgDashBoard2" onMouseOver={toggleVisibility4} onMouseLeave={toggleVisibility5} /> <input type="text" placeholder="Dash Board..." id="search-input3" style={{ display: isVisible3 ? 'block' : 'none' }} />
                <img src={user} alt="user" id="imgUser2" onMouseOver={toggleVisibility6} onMouseLeave={toggleVisibility7} />  <input type="text" placeholder="User..." id="search-input4" style={{ display: isVisible4 ? 'block' : 'none' }} />
                <img src={message} alt="message" id="imgMessage2" onMouseOver={toggleVisibility8} onMouseLeave={toggleVisibility9} /> <input type="text" placeholder="Message..." id="search-input5" style={{ display: isVisible5 ? 'block' : 'none' }} />
                <img src={pieChart} alt="piechart" id="imgAnalytics2" onMouseOver={toggleVisibility10} onMouseLeave={toggleVisibility11} /> <input type="text" placeholder="Analytics..." id="search-input6" style={{ display: isVisible6 ? 'block' : 'none' }} />
                <img src={cart} alt="order" id="imgOrder2" onMouseOver={toggleVisibility12} onMouseLeave={toggleVisibility13} /> <input type="text" placeholder="Order..." id="search-input7" style={{ display: isVisible7 ? 'block' : 'none' }} />
                <img src={saved} alt="saved" id="imgSaved2" onMouseOver={toggleVisibility14} onMouseLeave={toggleVisibility15} /> <input type="text" placeholder="Saved..." id="search-input8" style={{ display: isVisible8 ? 'block' : 'none' }} />
                <img src={setting} alt="setting" id="imgSetting2" onMouseOver={toggleVisibility16} onMouseLeave={toggleVisibility17} /> <input type="text" placeholder="Setting..." id="search-input9" style={{ display: isVisible9 ? 'block' : 'none' }} />
                <img src={setting} alt="setting" id="imgSetting2" onMouseOver={toggleVisibility20} onMouseLeave={toggleVisibility21} /> <input type="text" placeholder="Setting..." id="search-input92" style={{ display: isVisible92 ? 'block' : 'none' }} />
                <img src={setting} alt="setting" id="imgSetting2" onMouseOver={toggleVisibility22} onMouseLeave={toggleVisibility23} /> <input type="text" placeholder="Setting..." id="search-input93" style={{ display: isVisible93 ? 'block' : 'none' }} />
                <img src={logout} alt="setting" id="imgLogout2" onMouseOver={toggleVisibility18} onMouseLeave={toggleVisibility19} /> <input type="text" placeholder="Logout..." id="search-input10" style={{ display: isVisible10 ? 'block' : 'none' }} />
            </div>

            <div id="divDash"><h1>Dash Board</h1></div>

            <div id="anotherDiv" style={{ display: isVisibleWidgets ? 'block' : 'none' }}>
                <button id="crossButton" onClick={toggleVisibilityClose}>x</button>

                {/* {Object.keys(json).slice(0, 6).map((key, index) => (
                           <div key={key} className="insideDivs">
                               <input
                                   type="checkbox"
                                   id={`check${index + 1}`}
                                   className="checks"
                                   style={{ cursor: 'pointer' }}
                                   checked={selectedCheckbox === `check${index + 1}`}
                                   onChange={() => setSelectedCheckbox(`check${index + 1}`)}
                               />
                               <h1 id={`heading${index + 1}`}>{key}</h1>
                           </div>
                       ))} */}


                <div id="insideDivOne" className="insideDivs">
                    <input type="checkbox" id="checkOne" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkOne`}
                        //    onChange={() => setSelectedCheckbox(`checkOne`)} 
                        onChange={() => { handleCheckboxChange("checkOne") }}
                    />
                    <h1 id="headingOne">{Object.keys(json)[0]}</h1>
                </div>

                <div id="insideDivTwo" className="insideDivs">
                    <input type="checkbox" id="checkTwo" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkTwo`}
                        //    onChange={() => setSelectedCheckbox(`checkTwo`)}
                        onChange={() => { handleCheckboxChange("checkTwo") }}
                    />
                    <h1 id="headingTwo">{Object.keys(json)[1]}</h1>
                </div>

                <div id="insideDivThree" className="insideDivs">
                    <input type="checkbox" id="checkThree" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkThree`}
                        //    onChange={() => setSelectedCheckbox(`checkThree`)}
                        onChange={() => { handleCheckboxChange("checkThree") }}
                    />
                    <h1 id="headingThree">{Object.keys(json)[2]}</h1>
                </div>

                <div id="insideDivFour" className="insideDivs">
                    <input type="checkbox" id="checkFour" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkFour`}
                        //    onChange={() => setSelectedCheckbox(`checkFour`)} 
                        onChange={() => { handleCheckboxChange("checkFour") }}
                    />
                    <h1 id="headingFour">{Object.keys(json)[3]}</h1>
                </div>

                <div id="insideDivFive" className="insideDivs">
                    <input type="checkbox" id="checkFive" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkFive`}
                        //    onChange={() => setSelectedCheckbox(`checkFive`)}
                        onChange={() => { handleCheckboxChange("checkFive") }}
                    />
                    <h1 id="headingFive">{Object.keys(json)[4]}</h1>
                </div>

                <div id="insideDivSix" className="insideDivs">
                    <input type="checkbox" id="checkSix" className="checks" style={{ cursor: 'pointer' }}
                        // checked={selectedCheckbox === `checkSix`}
                        //    onChange={() => setSelectedCheckbox(`checkSix`)}
                        onChange={() => { handleCheckboxChange("checkSix") }}
                    />
                    <h1 id="headingSix">{Object.keys(json)[5]}</h1>
                </div>

                <div id="checkButtons">
                    <button id="viewButton" onClick={viewClick}>View</button>
                    <button id="addButton">Add</button>
                    <button id="cancelButton">Cancel</button>
                </div>
            </div>

            <div id="viewModel" style={{ display: isVisisbleView ? "block" : "none" }}>
                <button id="viewAddButton" className="viewDivButtons">Add</button>
                <button id="viewQueryButton" className="viewDivButtons">Query</button>
                <button id="viewModifyButton" className="viewDivButtons">Modify</button>
                <button id="viewDeleteButton" className="viewDivButtons">Delete</button>
                <button id="viewCrossButton" className="viewDivButtons" onClick={toggleVisibilityViewClose}>x</button>
                <button id="viewPreviousButton" className="viewDivButtons"
                    onClick={clickPrevious}
                >
                    Previous
                     
                    </button>
                <button id="viewNextButton" className="viewDivButtons" onClick={clickNext}>Next</button>

                <div id="divAppend">
                    {/* <h1 id="headAppend">{selectedHeading}</h1> */}
                    {/* <h1 id="headAppend">{array}</h1> */}
                    {array}
                </div>
            </div>

        </div>
    );
};

export default DashMenu3;
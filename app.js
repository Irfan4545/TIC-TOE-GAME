let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newbtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");


let turn0=true;
const winpattersn=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]

];
const resetgame=()=>{
    turn0=true;
    enabalebox();
    msgcontainer.classList.add("hide");

}

boxes.forEach((box) =>{
    box.addEventListener("click" ,() =>{
        if(turn0)
        {
            box.innerText="0";
            turn0=false;

        }else{
            box.innerText="x";
            turn0=true;
        }
        box.disabled=true;
        checkwinner();
        chexkdraw();
    })
});

const disablebox=()=>{
    for(let boxs of boxes)
    {
        boxs.disabled=true;
    }
};

const enabalebox=()=>{
    for(let boxs of boxes)
    {
        boxs.disabled=false;
        boxs.innerText="";
    }
};

const showwinner=(winner) =>{
    msg.innerText=`Congratualation Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disablebox();
}


const checkwinner=() =>{
    for(let patters of winpattersn)
    {
        let pos1val=boxes[patters[0]].innerText;
        let pos2val=boxes[patters[1]].innerText;
        let pos3val=boxes[patters[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != "")
        {
            if(pos1val===pos2val && pos2val===pos3val)
            {
                showwinner(pos1val);
            }
           
        }
    }
};
const drawwinner=()=>{
    msg.innerText="Game Draw";
    msgcontainer.classList.remove("hide");
    disablebox();
}

const chexkdraw=()=>{
    let isdraw=true;
    for(let box of boxes){
        if(box.innerText===""){
            isdraw=false;
            break;
        }
       
    }
    if(isdraw){
        drawwinner();
    }

};

newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);



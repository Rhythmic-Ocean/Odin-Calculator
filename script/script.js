const nums = "1234567890"
const op = "/*-+=C"

function add(a, b){
    return a + b;
}

function subtract(a , b){
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    return a / b;
}

function operate(a, b, c){
    num1 = Number(a)
    num2 = Number(c)
    if (b == '+'){
        return add(num1, num2)
    }
    else if(b == '-'){
        return subtract(num1, num2);
    }
    else if(b == '*'){
        return multiply(num1, num2);
    }
    else if(b == '/'){
        return divide(num1, num2);
    }

}


let prefix = ""
let infix = ""
let suffix = ""
let result = ""
let pre= false
let opp = false
let suf = false

function reset(){
    prefix = ""
    infix = ""
    suffix = ""
    result = ""
    pre = false
    opp = false
    suf = false
}

let par = document.querySelector("p")


let buttons = document.querySelector(".letters");
buttons.addEventListener('click', (e) =>{
    let btn = e.target;

    if((nums.includes(btn.id))){
        if (opp == true){
            suffix += btn.id
            par.textContent = btn.id
            suf = true
            console.log(suffix)
        }
        else{
            prefix+= btn.id;
            par.textContent = btn.id
            pre = true
            console.log(prefix)
        }
    }
    else if((op.includes(btn.id)) && pre){
        if(btn.id == 'C'){
            reset();
            par.textContent = ""
        }
        else if(infix == ""){
            infix += btn.id
            opp = true;
            console.log(infix)
        }
        else if(suf && pre){
            result += operate(prefix, infix, suffix)
            if (btn.id == '='){
                par.textContent = result
                console.log(result)
                reset()
            }
            else{
                prefix = result
                console.log(prefix)
                infix = btn.id
                console.log(infix)
                suffix = ""
                suf = false
                result = ""
            }
        }
    }
})

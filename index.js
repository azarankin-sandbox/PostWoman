    /* set await (async) every set */
    /* set ready as javascript */
    /* local storage */
    /* set functions inside the class and import it take care of result area!  */ 
    /* add credit line */
    /* set post data type json */
    /* fetch error to print POST/ PUT*/
    /* store data in local storage */
    /*request with cookies */
    /* request with file */
    /* Set a builder for settings instead upstate */
document.addEventListener('DOMContentLoaded', () => {
        const address = getElement('address'), methodSelect = getElement('method'), resultTxt = getElement('result'), sendWithSelect = getElement('sendWith'), messageTxt = getElement('message');
        //sendWithSelect.value = 'axios'; //remove
        messageTxt.value = Send.textAreaReset;
        resultTxt.value = Send.textAreaReset;
        const data = new Data('#form_id', methodSelect.value, address.value, sendWithSelect.value); //ajaxJquery
        upState();
        address.focus();
        //console.log('data.action', data.action); console.log('data.method', data.type); console.log('data.form', data.form);  //remove
        changeEvent(methodSelect, () => { upState(); if(data.isContainsExampleAddress()) address.value = data.example; }); // change for methods get : post between, http://httpbin.org/get : http://httpbin.org/post
        changeEvent(sendWithSelect, () => { upState(); });
        clickEvent('example', () => { address.value = data.example; }); //insert example to address bar
        clickEvent('submit', (e) => { Send.submitPrevent(e); resultTxt.value = Send.textAreaReset; upState(); data.message = data.isMessageData ? messageTxt.value : null; data.send(); }); //set message area data for post and put methods
        clickEvent('getAnd', () => { address.value += (address.value).includes("?") ? '&' : '?'; address.focus(); });    //add ? and then & & & for sending address, back the focus
        clickEvent('emptyMessage', () => { resultTxt.value = Send.textAreaReset; });    //empty message area
        clickEvent('emptyResult', () => { messageTxt.value = Send.textAreaReset; });    //empty result area
        function upState(){
            data.sendWith = sendWithSelect.value;   //select, set sending with fetch, ajax jquery, ajax javascript, form submit
            data.type = methodSelect.value; // select, set method get, post, delete, put
            messageTxt.disabled = !data.isMessageData ? true : false;   // set Message area for methods post and put
            getElement('file').disabled = !data.isFileUpload ? true : false;    // file upload activate for post
            data.action = address.value;   }   //address to send
}   );


async function formSubmit({action, type, message}){  //  put inside the class take care of result area!
    alert('formSubmit on develop');
    return;
}

async function axiosFunction({action, type, message}){  //  put inside the class take care of result area!
    //alert('axios on develop');
    const resultId = 'result';
    axios({
        method: type,
        url: action,
        data: Send.jsonToUrl(message)
    }).then(res => {Send.setResult(resultId, res, '', '');}).catch(error => {Send.setResult(resultId, '', '', error);});
}

async function fetchJavascript({action, type, message}){ //data //  put inside the class take care of result area!
    const resultId = 'result';

    fetch(action, {
        method: type,
        headers: { 'Accept': 'application/json, text/plain,', 'Content-Type':'application/x-www-form-urlencoded'}, //'Content-Type': 'application/json'
        body: message ?  Send.jsonToUrl(message) /**JSON.stringify(message)*/ : null,
    })
    .then( response =>  {
            if(response.status>=400) return;    //throw
            return response.text();
        }  )
    .then(content => {let res; try{res = JSON.parse(content);} catch{res = content} Send.setResult(resultId, res, '', ''); } )
    .catch((error) => { Send.setResult(resultId, '', '', error);} );


/*
(async () => {
  const rawResponse = await fetch(action, {
    method: type,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: message ? JSON.stringify(message) : null,
  });
  const content = await rawResponse.json();
  Send.setResult(resultId, content, '', '');
  //console.log(content);
})();
*/

}

async function ajaxXHR({action, type, message}){  //  put inside the class take care of result area!
    alert('ajaxXHR on develop');
}

async function ajaxJquery({action, type, message}){ //data //  put inside the class take care of result area!
    const resultId = 'result';
    if (!window.jQuery) return; //trow
    jQuery.ajax( action, {
            type: type, data: message, // $( form ).serializeArray(), /**/ //.push('{name:value}')
            success: (data, status, error) => {
                if(status != 'success'){ Send.setResult(resultId, data, status, error); }
                else if(data){ Send.setResult(resultId, data, '', '');  }
            }, error: (data, status, error) => { Send.setResult(resultId, data, status, error); },
    }   );
}

function getElement(id){if(typeof id == 'string')  return document.getElementById(id);}
function clickEvent(id, externalFunction ){ if(typeof id == 'string') return document.getElementById(id).addEventListener('click', (e)=>{ externalFunction(e) } ); }
function changeEvent(element, externalFunction ){ if(typeof element == 'object') return element.addEventListener('change', (e)=>{ externalFunction(e) } ); }



class Send{
    static jsonToUrl(message){return (new URLSearchParams(message)).toString();}
    static submitPrevent(e){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
    static setResult(resultId, data, status, error){ const result = document.getElementById(resultId); try { result.value = status + data ? JSON.stringify(data, null, 2) : '' + error ; } catch (e) { result.value = status + data + error; } console.log('Result:', {"data": data, "status": status,"error": error}); }
    static textAreaReset = '{\r\n "": "" \r\n}';
}

class Data{
    #form; #action; #type; #sendWith; #message = {}; #example; #isMessageData; #isFileUpload;
    get form(){ return this.#form; }
    set action(action){ this.#action = action.trim(); }
     get action(){ return this.#action; }
    set type(type){ 
        this.#isMessageData = false; this.#isFileUpload = false; this.#example = '';
        const actions = [['post', ()=>{this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/post';}]
                    , ['get', ()=>{this.#example = 'http://httpbin.org/get';}] , ['put', ()=>{this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/put';}]  , ['delete', ()=>{this.#example = 'http://httpbin.org/delete';}]]
        actions.find(x => x[0] == type)[1]();
        this.#type = type;   
    } get type(){return this.#type;}

            //to builder!
    set message(message){ try{ this.#message = JSON.parse(message); } catch{ alert('Cant turn the message to JSON !'); } }
     get message(){ return this.#message; }
    set sendWith(sendWith){
            const sendFunctions = [['ajaxJquery', ajaxJquery ], ['ajaxJavascript', ajaxXHR ], ['fetchJavascript', fetchJavascript], ['formSubmit', formSubmit ], ['axios', axiosFunction ]];
            this.#sendWith = sendFunctions.find(x => x[0] == sendWith)[1];
        } 
    get isMessageData(){ return this.#isMessageData; }
    get isFileUpload(){ return this.#isFileUpload; }
    get example(){ return this.#example; }
    constructor(formId, type, action, sendWith) { /*super();*/ this.#form = formId; this.action = action; this.type = type; this.sendWith = sendWith; }
    send(){ this.#sendWith(this) }
    isContainsExampleAddress(){ return (this.action).includes("http://httpbin.org") ? true : false; }
}
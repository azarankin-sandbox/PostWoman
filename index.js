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
        const addressTxt = getElement('address'), methodSelect = getElement('method'), resultTxt = getElement('result'), sendWithSelect = getElement('sendWith'), messageTxt = getElement('message');
        messageTxt.value = Send.textAreaReset;
        resultTxt.value = Send.textAreaReset; 
        const data = new Data();
        const action = new Action();
        action.resultId = 'result';// 'form_id'
        upState();
        addressTxt.focus();
        changeEvent(methodSelect, () => { upState(); if(action.isContainsExampleAddress()) addressTxt.value = action.example; }); // change for methods get : post between, http://httpbin.org/get : http://httpbin.org/post
        changeEvent(sendWithSelect, () => { upState(); });
        clickEvent('example', () => { addressTxt.value = action.example; }); //insert example to address bar
        clickEvent('submit', (e) => {
             Send.submitPrevent(e);
              resultTxt.value = Send.textAreaReset;
              upState();
              data.message = action.isMessageData ? messageTxt.value : null;
              action.send(); 
            }); //set message area data for post and put methods
        clickEvent('getAnd', () => { addressTxt.value += (addressTxt.value).includes("?") ? '&' : '?'; addressTxt.focus(); });    //add ? and then & & & for sending address, back the focus
        clickEvent('emptyMessage', () => { resultTxt.value = Send.textAreaReset; });    //empty message area
        clickEvent('emptyResult', () => { messageTxt.value = Send.textAreaReset; });    //empty result area
        function upState(){
            data.type = methodSelect.value; // selected, set method get, post, delete, put
            data.action = addressTxt.value;
            action.data = data;
            action.sendWith = sendWithSelect.value;   //selected, set sending with fetch, ajax jquery, ajax javascript, form submit
            messageTxt.disabled = !action.isMessageData ? true : false;   // set Message area for methods post and put
            getElement('file').disabled = !action.isFileUpload ? true : false;    // file upload activate for post
               }   //address to send
}   );

// event shortcut functions
function getElement(id){if(typeof id === 'string') return document.getElementById(id);if(typeof id === 'object') return id;}
function clickEvent(id, externalFunction ){ if(typeof id == 'string') return getElement(id).addEventListener('click', (e)=>{ externalFunction(e) } ); }
function changeEvent(element, externalFunction ){ return getElement(element).addEventListener('change', (e)=>{ externalFunction(e) } ); }

class Action{
    #data; #formId; #resultId; #example; #sendWith; #isMessageData; #isFileUpload;
    set resultId(resultId){ this.#resultId = resultId; }
    set data(data){if(typeof data === 'object') {
        this.#data = data;
        this.#isMessageData = false; this.#isFileUpload = false; this.#example = '';
        [   // set: #isMessageData, #isFileUpload, #example
            ['post', ()=>{this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/post';}]
            , ['get', ()=>{this.#example = 'http://httpbin.org/get';}]
            , ['put', ()=>{this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/put';}]
            , ['delete', ()=>{this.#example = 'http://httpbin.org/delete';}]
        ].find(x => x[0] == data.type)[1]();
        } else alert('data is not an object ')}
    set sendWith(sendWith){
            this.#sendWith = [
                ['ajaxJquery', Send.ajaxJquery ]
                , ['ajaxJavascript', Send.ajaxXHR ]
                , ['fetchJavascript', Send.fetchJavascript]
                , ['formSubmit', Send.formSubmit ]
                , ['axios', Send.axiosFunction ]
            ].find(x => x[0] == sendWith)[1];
        } 
    get isMessageData(){ return this.#isMessageData; }
    get isFileUpload(){ return this.#isFileUpload; }
    get example(){ return this.#example; }

    constructor() { /*super();*/ }

    send(){ this.#sendWith(this.#resultId ,this.#data) }

    isContainsExampleAddress(){ return (this.action).includes("http://httpbin.org") ? true : false; }
}


class Data{
    #action; #type; #message = {};
    set action(action){ this.#action = action.trim(); }
    get action(){ return this.#action; }
    set type(type){ this.#type = type; }
    get type(){return this.#type;}
    set message(message){ try{ this.#message = JSON.parse(message); } catch{ alert('Cant turn the message to JSON !'); } }
    get message(){ return this.#message; }
    constructor() { /*super();*/ }
}


class Send{ //all static functions, and GRUD functions
    static jsonToUrl(message){return (new URLSearchParams(message)).toString();}

    static submitPrevent(e){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }

    static setResult(resultId, data, status, error){ const result = document.getElementById(resultId); try { result.value = status + data ? JSON.stringify(data, null, 2) : '' + error ; } catch (e) { result.value = status + data + error; } console.log('Result:', {"data": data, "status": status,"error": error}); }

    static textAreaReset = '{\r\n "": "" \r\n}';

    static formSubmit(resultId, {action, type, message}){  //  put inside the class take care of result area!
        alert('formSubmit on develop');
        return;
    }

    //GRUD functions
    static axiosFunction(resultId, {action, type, message}){  //  put inside the class take care of result area!
        axios({
                method: type,
                url: action,
                data: Send.jsonToUrl(message)
            }).then(res => {Send.setResult(resultId, res, '', '');}).catch(error => {Send.setResult(resultId, '', '', error);});
    }

    static fetchJavascript(resultId, {action, type, message}){ //data //  put inside the class take care of result area!
    fetch(action, {
            method: type,
            headers: { 'Accept': 'application/json, text/plain,', 'Content-Type':'application/x-www-form-urlencoded'}, //'Content-Type': 'application/json'
            body: message ? Send.jsonToUrl(message) /**JSON.stringify(message)*/ : null,
        })
        .then( response =>  {
                if(response.status>=400) return;    //throw
                return response.text();
            }  )
        .then(content => {let res; try{res = JSON.parse(content);} catch{res = content} Send.setResult(resultId, res, '', ''); } )
        .catch((error) => { Send.setResult(resultId, '', '', error);} );
    }

    static ajaxXHR(resultId, {action, type, message}){  //  put inside the class take care of result area!
        alert('ajaxXHR on develop');
    }

   static ajaxJquery(resultId, {action, type, message}){ //data //  put inside the class take care of result area!
        if (!window.jQuery) return; //trow
        jQuery.ajax( action, {
                type: type, data: message, // $( form ).serializeArray(), /**/ //.push('{name:value}')
                success: (data, status, error) => {
                    if(status != 'success'){ Send.setResult(resultId, data, status, error); }
                    else if(data){ Send.setResult(resultId, data, '', '');  }
                }, error: (data, status, error) => { Send.setResult(resultId, data, status, error); },
        }   );
    }

}
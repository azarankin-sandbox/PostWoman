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
        messageTxt.value = SendStatics.textAreaReset;
        resultTxt.value = SendStatics.textAreaReset;
        const data = new Data('form_id', 'result', methodSelect.value, address.value, sendWithSelect.value); //ajaxJquery
        upState();
        address.focus();
        //console.log('data.action', data.action); console.log('data.method', data.type); console.log('data.form', data.form);  //remove
        changeEvent(methodSelect, () => { upState(); if(data.isContainsExampleAddress()) address.value = data.example; }); // change for methods get : post between, http://httpbin.org/get : http://httpbin.org/post
        changeEvent(sendWithSelect, () => { upState(); });
        clickEvent('example', () => { address.value = data.example; }); //insert example to address bar
        clickEvent('submit', (e) => { SendStatics.submitPrevent(e); resultTxt.value = SendStatics.textAreaReset; upState(); data.message = data.isMessageData ? messageTxt.value : null; data.send(); }); //set message area data for post and put methods
        clickEvent('getAnd', () => { address.value += (address.value).includes("?") ? '&' : '?'; address.focus(); });    //add ? and then & & & for sending address, back the focus
        clickEvent('emptyMessage', () => { resultTxt.value = SendStatics.textAreaReset; });    //empty message area
        clickEvent('emptyResult', () => { messageTxt.value = SendStatics.textAreaReset; });    //empty result area
        function upState(){
            data.sendWith = sendWithSelect.value;   //select, set sending with fetch, ajax jquery, ajax javascript, form submit
            data.type = methodSelect.value; // select, set method get, post, delete, put
            messageTxt.disabled = !data.isMessageData ? true : false;   // set Message area for methods post and put
            getElement('file').disabled = !data.isFileUpload ? true : false;    // file upload activate for post
            data.action = address.value;   }   //address to send
}   );

function getElement(id){if(typeof id === 'string') return document.getElementById(id);if(typeof id === 'object') return id;}
function clickEvent(id, externalFunction ){ if(typeof id == 'string') return getElement(id).addEventListener('click', (e)=>{ externalFunction(e) } ); }
function changeEvent(element, externalFunction ){ return getElement(element).addEventListener('change', (e)=>{ externalFunction(e) } ); }



class SendStatics{
    static jsonToUrl(message){return (new URLSearchParams(message)).toString();}
    static submitPrevent(e){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
    static setResult(resultId, data, status, error){ const result = document.getElementById(resultId); try { result.value = status + data ? JSON.stringify(data, null, 2) : '' + error ; } catch (e) { result.value = status + data + error; } console.log('Result:', {"data": data, "status": status,"error": error}); }
    static textAreaReset = '{\r\n "": "" \r\n}';
}




class Action{
    #data;
    constructor(data) {
        /*super();*/
        this.#data = data;
    }

}


class Data{
    #formId; #ResultId; #action; #type; #sendWith; #message = {}; #example; #isMessageData; #isFileUpload;
    get form(){ return this.#formId; }
    set action(action){ this.#action = action.trim(); }
     get action(){ return this.#action; }
    set type(type){ 
        this.#isMessageData = false; this.#isFileUpload = false; this.#example = '';
        const actions = [
                ['post', ()=>{this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/post';}]
                , ['get', ()=>{this.#example = 'http://httpbin.org/get';}]
                , ['put', ()=>{this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/put';}]
                , ['delete', ()=>{this.#example = 'http://httpbin.org/delete';}]
        ]
        actions.find(x => x[0] == type)[1]();
        this.#type = type;   
    } get type(){return this.#type;}
    
            //to builder!
    set message(message){ try{ this.#message = JSON.parse(message); } catch{ alert('Cant turn the message to JSON !'); } }
     get message(){ return this.#message; }
    set sendWith(sendWith){
            const sendFunctions = [
                ['ajaxJquery', this.ajaxJquery ]
                , ['ajaxJavascript', this.ajaxXHR ]
                , ['fetchJavascript', this.fetchJavascript]
                , ['formSubmit', this.formSubmit ]
                , ['axios', this.axiosFunction ]
            ];
            this.#sendWith = sendFunctions.find(x => x[0] == sendWith)[1];
    } 
    get isMessageData(){ return this.#isMessageData; }
    get isFileUpload(){ return this.#isFileUpload; }
    get example(){ return this.#example; }
    constructor(formId, resultId, type, action, sendWith) {
            /*super();*/
            this.#formId = formId;
            this.#ResultId = resultId;
            this.action = action;
            this.type = type;
            this.sendWith = sendWith;
    }
    send(){ this.#sendWith() }
    isContainsExampleAddress(){ return (this.action).includes("http://httpbin.org") ? true : false; }

    formSubmit(){  //  put inside the class take care of result area!
        alert('formSubmit on develop');
        return;
    }
    axiosFunction(){  //  put inside the class take care of result area!
        const resultId = this.#ResultId;
        axios({
                method: this.type,
                url: this.action,
                data: SendStatics.jsonToUrl(this.message)
            }).then(res => {SendStatics.setResult(resultId, res, '', '');}).catch(error => {SendStatics.setResult(resultId, '', '', error);});
    }
    fetchJavascript(){ //data //  put inside the class take care of result area!
    const resultId = this.#ResultId;
    fetch(this.action, {
            method: this.type,
            headers: { 'Accept': 'application/json, text/plain,', 'Content-Type':'application/x-www-form-urlencoded'}, //'Content-Type': 'application/json'
            body: this.message ? SendStatics.jsonToUrl(this.message) /**JSON.stringify(message)*/ : null,
        })
        .then( response =>  {
                if(response.status>=400) return;    //throw
                return response.text();
            }  )
        .then(content => {let res; try{res = JSON.parse(content);} catch{res = content} SendStatics.setResult(resultId, res, '', ''); } )
        .catch((error) => { SendStatics.setResult(resultId, '', '', error);} );
    }
    ajaxXHR(){  //  put inside the class take care of result area!
        alert('ajaxXHR on develop');
    }
    ajaxJquery(){ //data //  put inside the class take care of result area!
        const resultId = this.#ResultId;
        if (!window.jQuery) return; //trow
        jQuery.ajax( this.action, {
                type: this.type, data: this.message, // $( form ).serializeArray(), /**/ //.push('{name:value}')
                success: (data, status, error) => {
                    if(status != 'success'){ SendStatics.setResult(resultId, data, status, error); }
                    else if(data){ SendStatics.setResult(resultId, data, '', '');  }
                }, error: (data, status, error) => { SendStatics.setResult(resultId, data, status, error); },
        }   );
    }
    
}
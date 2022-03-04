    /* set await (async) every set */
    /* import/export  */ 
    /* local storage */
    /* request with cookies */
    /* request with file */
    /* try catch empty address send on cors protection*/
    /* improve scroll*/
    /* static class set as function */
    /* make the logo smaller */
document.addEventListener('DOMContentLoaded', () => {
        const addressTxt = getElement('address'), methodSelect = getElement('method'), resultTxt = getElement('result'), sendWithSelect = getElement('sendWith'), messageTxt = getElement('message');
        messageTxt.value = Send.textAreaReset;
        resultTxt.value = Send.textAreaReset; 
        upState();
        addressTxt.focus();
        changeEvent(methodSelect, () => { upState().isContainsExampleAddress(addressTxt); }); 
        changeEvent(sendWithSelect, () => upState() );
        clickEvent('example', () =>  upState().setExampleAddress(addressTxt) ); //insert example to address bar
        clickEvent('submit', (e) =>  {
            upState().send(e ,messageTxt.value); 
            //const y = getElement(resultTxt).getBoundingClientRect().top+ window.scrollY;
            //window.scroll({top: y*0.5 , behavior: 'smooth' });
        } ); //set message area data for post and put methods
        clickEvent('getAnd', () => { addressTxt.value += (addressTxt.value).includes("?") ? '&' : '?'; addressTxt.focus(); });    //add ? and then & & & for sending address, back the focus
        clickEvent('emptyMessage', () => resultTxt.value = Send.textAreaReset );    //empty message area
        clickEvent('emptyResult', () => messageTxt.value = Send.textAreaReset );    //empty result area
        function upState(){
            return new Action(resultTxt).setDataSendWith(new Data(methodSelect.value, addressTxt.value) , sendWithSelect.value)
                .setMessageUploadFileAreas(messageTxt, 'file');// file upload activate for post
        }
}   );

// event shortcut functions
function getElement(id){if(typeof id === 'string') return document.getElementById(id);if(typeof id === 'object') return id;}
function clickEvent(id, externalFunction ){ if(typeof id == 'string') return getElement(id).addEventListener('click', (e)=>{ externalFunction(e) } ); }
function changeEvent(element, externalFunction ){ return getElement(element).addEventListener('change', (e)=>{ externalFunction(e) } ); }
class Action{
    #data; #formId; #resultId; #example; #sendWith; #isMessageData; #isFileUpload;

    constructor(resultId) { this.#resultId = resultId }

    setDataSendWith(data, sendWith){
        if(typeof data !== 'object') {alert('data is not an object '); return;}
        this.#data = data;
        this.#isMessageData = false; this.#isFileUpload = false; this.#example = '';
        [   // set: #isMessageData, #isFileUpload, #example
            ['post', ()=>{this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/post';}]
            , ['get', ()=>{this.#example = 'http://httpbin.org/get';}]
            , ['put', ()=>{this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/put';}]
            , ['delete', ()=>{this.#example = 'http://httpbin.org/delete';}]
        ].find(x => x[0] == this.#data.method)[1]();
        this.#sendWith = [
                ['ajaxJquery', Send.ajaxJquery ]
                , ['ajaxJavascript', Send.ajaxXHR ]
                , ['fetchJavascript', Send.fetchJavascript]
                , ['formSubmit', Send.formSubmit ]
                , ['axios', Send.axiosFunction ]
            ].find(x => x[0] == sendWith)[1];
        return this;
    }

    setMessageUploadFileAreas(messageTxt, fileArea){
        getElement(messageTxt).disabled = !this.#isMessageData ? true : false;   // set Message area for methods post and put
        getElement(fileArea).disabled = !this.#isFileUpload ? true : false; 
        return this;
    }

    setExampleAddress(addressTxt){ getElement(addressTxt).value = this.#example; }

    isContainsExampleAddress(addressTxt){   //Change Example Address if Contains
            if(this.#data.address.includes("http://httpbin.org"))
            getElement(addressTxt).value = this.#example;
    }

    send(e, message){ 
        Send.submitPrevent(e);
        this.#data.message = this.#isMessageData ? message : null;
        getElement(this.#resultId).value = Send.textAreaReset;
        this.#sendWith(this.#resultId ,this.#data) 
    }
}

class Data{
    #address; #method; #message = {};
    set address(address){ this.#address = address.trim(); }
    get address(){ return this.#address; }
    set method(method){ this.#method = method; }
    get method(){return this.#method;}
    set message(message){ try{ this.#message = JSON.parse(message); } catch{ alert('Cant turn the message to JSON !'); } }
    get message(){ return this.#message; }
    constructor(method, address) { this.method = method; this.address = address; }
}

class Send{ //all static functions, and GRUD functions
    static jsonToUrl(message){return (new URLSearchParams(message)).toString();}
    static submitPrevent(e){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
    static setResult(resultId, data, status, error){ const result = getElement(resultId); try { result.value = status + data ? JSON.stringify(data, null, 2) : '' + error ; } catch (e) { result.value = status + data + error; } console.log('Result:', {"data": data, "status": status,"error": error}); }
    static textAreaReset = '{\r\n "": "" \r\n}';
        //CRUD functions
    static formSubmit(resultId, {address, method, message}){ //data//
        alert('formSubmit on develop');
    }
    static ajaxXHR(resultId, {address, method, message}){ //data//
        alert('ajaxXHR on develop');
    }
    static axiosFunction(resultId, {address, method, message}){ //data//
        axios({
                method: method,
                url: address,
                data: Send.jsonToUrl(message)
            }).then(res => {Send.setResult(resultId, res, '', '');}).catch(error => {Send.setResult(resultId, '', '', error);});
    }
    static fetchJavascript(resultId, {address, method, message}){ //data//
    fetch(
            address, {
            method: method,
            headers: { 'Accept': 'application/json, text/plain,', 'Content-Type':'application/x-www-form-urlencoded'}, //'Content-Type': 'application/json'
            body: message ? Send.jsonToUrl(message) : null, //JSON.stringify(message)//
        })
        .then( response =>  {  if(response.status>=400) return; /*throw*/ return response.text(); }  )
        .then(content => {let res; try{res = JSON.parse(content);} catch{res = content} Send.setResult(resultId, res, '', ''); } )
        .catch((error) => { Send.setResult(resultId, '', '', error);} );
    }
   static ajaxJquery(resultId, {address, method, message}){ //data//
        if (!window.jQuery) return; //trow//
        jQuery.ajax( 
                address, {
                type: method,
                data: message, // $( form ).serializeArray() //.push('{name:value}')//
                success: (data, status, error) => {
                    if(status != 'success'){ Send.setResult(resultId, data, status, error); }
                    else if(data){ Send.setResult(resultId, data, '', '');  }
                }, error: (data, status, error) => { Send.setResult(resultId, data, status, error); },
        }   );
    }
}
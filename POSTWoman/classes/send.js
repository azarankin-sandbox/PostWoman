import Action from './action.js?12234';
import Data from './data.js?12234';
import {getElement} from '../javascript/elements.js';
export default class Send extends Action{   //Patterns, Builders
    #data; #formId; #resultId; #example; #sendWith; #isMessageData; #isFileUpload;
    constructor(formId ,resultId) { super(); this.#formId = formId; this.#resultId = resultId; }
    getData(){
        return {method: this.#data.method, address: this.#data.address, message: this.#data.message};
    }
    setDataSendWith(method, address, sendWith){
        this.#isMessageData = false; this.#isFileUpload = false; this.#example = '';
        this.#data = new Data(method, address);
        switch (method){
            case 'post': this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/post'; break;
            case 'get': this.#example = 'http://httpbin.org/get'; break;
            case 'put': this.#isMessageData = true; this.#isFileUpload = true; this.#example = 'http://httpbin.org/put'; break;
            case 'delete': this.#example = 'http://httpbin.org/delete'; break;
        }
        this.#sendWith = (() => {
            switch (sendWith){
                case 'ajaxJquery': return Send.ajaxJquery;
                case 'ajaxJavascript' : return Send.ajaxXHR;
                case 'fetchJavascript': return Send.fetchJavascript;
                case 'formSubmit': return 'formSubmit';
                case 'axios': return Send.axiosFunction;
            }
        }) ();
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
    submit(e, message){ 
        if(this.#sendWith !== 'formSubmit'){
            this.#data.message = this.#isMessageData ? message : null;
            getElement(this.#resultId).value = Send.textAreaReset;
            this.#sendWith(this.#resultId ,this.#data);
        }else if(this.#data.method !== 'get' && this.#data.method !== 'post'){   
            alert(`method (${this.#data.method}) not allowed with (Form Submit)`);
        }else { // === 'formSubmit' === 'get' / 'post'
            getElement(this.#formId).method = this.#data.method;
            getElement(this.#formId).action = this.#data.address;
            return; //formSubmit//
        }
        Send.submitPrevent(e);
    }
}
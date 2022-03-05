import Send from '../classes/send.js?12234';
import {getElement, clickEvent,changeEvent} from './elements.js';
export function onReady(){
    const addressTxt = getElement('address')
            , methodSelect = getElement('method')
            , resultTxt = getElement('result')
            , formId = getElement('form')
            , sendWithSelect = getElement('sendWith')
            , messageTxt = getElement('message')
            , fileArea = getElement('file');
    messageTxt.value = Send.textAreaReset;
    resultTxt.value = Send.textAreaReset; 
    upStateSend();
    addressTxt.focus();
    changeEvent(methodSelect, () => { upStateSend().isContainsExampleAddress(addressTxt); }); 
    changeEvent(sendWithSelect, () => upStateSend() );
    clickEvent('example', () =>  upStateSend().setExampleAddress(addressTxt) ); //insert example to address bar
    clickEvent('submit', (e) =>  { upStateSend().submit(e ,messageTxt.value); /*add scroll conditions here */ } ); //set message area data for post and put methods
    clickEvent('getAnd', () => { addressTxt.value += (addressTxt.value).includes("?") ? '&' : '?'; addressTxt.focus(); });    //add ? and then & & & for sending address, back the focus
    clickEvent('emptyMessage', () => resultTxt.value = Send.textAreaReset );    //empty message area
    clickEvent('emptyResult', () => messageTxt.value = Send.textAreaReset );    //empty result area
    function upStateSend(){
        return new Send(formId, resultTxt)
            .setDataSendWith(methodSelect.value, addressTxt.value, sendWithSelect.value)
            .setMessageUploadFileAreas(messageTxt, fileArea);// file upload activate for post
    }
}
export default class Data{
    #address; #method; #message = {};
    set address(address){ this.#address = address.trim(); }
    get address(){ return this.#address; }
    set method(method){ this.#method = method; }
    get method(){return this.#method;}
    set message(message){ try{ this.#message = JSON.parse(message); } catch{ alert('Cant turn the message to JSON !'); } }
    get message(){ return this.#message; }
    constructor(method, address) { this.method = method; this.address = address; }
}
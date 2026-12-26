const form=document.querySelector("#todo-form");
const input=document.querySelector("#todo-input");
const list=document.querySelector("#todo-list");
const count=document.querySelector("#todo-count");
const emptyState=document.querySelector("#empty-state");
const message=document.querySelector("#form-message");
let nextId=1;
const todos=[];
function render(){
  list.replaceChildren();
  for(const todo of todos){
    const item=document.createElement("li");
    item.className="todo-item"+(todo.completed?" is-complete":"");
    const toggle=document.createElement("button");
    toggle.className="complete-toggle";toggle.type="button";
    toggle.setAttribute("aria-pressed",String(todo.completed));
    toggle.setAttribute("aria-label",(todo.completed?"標記為未完成：":"標記為完成：")+todo.text);
    toggle.addEventListener("click",()=>{todo.completed=!todo.completed;render();});
    const text=document.createElement("span");text.className="todo-text";text.textContent=todo.text;
    const remove=document.createElement("button");remove.className="delete-button";remove.type="button";remove.textContent="刪除";
    remove.setAttribute("aria-label","刪除待辦事項："+todo.text);
    remove.addEventListener("click",()=>{const index=todos.findIndex(entry=>entry.id===todo.id);if(index!==-1)todos.splice(index,1);render();});
    item.append(toggle,text,remove);list.append(item);
  }
  count.textContent=todos.length+" 項";emptyState.hidden=todos.length!==0;
}
form.addEventListener("submit",event=>{
  event.preventDefault();const text=input.value.trim();
  if(!text){message.textContent="請輸入待辦事項";input.focus();return;}
  todos.push({id:nextId++,text,completed:false});input.value="";message.textContent="";render();input.focus();
});
input.addEventListener("input",()=>{if(input.value.trim())message.textContent="";});
render();



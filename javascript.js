function change(){
	var head=document.getElementById("headline");
	
	if(head.textContent=="Java"){
	head.textContent="Cloud";
	head.style.color="blue";
	head.style.fontFamily="Arial";
	head.style.fontSize="30px";
	
}
else{
	head.textContent="Java";
	head.style.color="red";
	head.style.fontFamily="Geotgia";
	head.style.fontSize="40px";
	
}
}
function change(){
		var input=document.getElementById("user input");
		var list=document.getElementById("Name List");
		var item=document.createElement("li");
		item.textContent=input.value;
		list.append(text);
		input.value="";
	}

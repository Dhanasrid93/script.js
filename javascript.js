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

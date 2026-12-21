function change()
	var head=document.getelementByID("heading");
	console.log("button clickerd");
	if(head.textcontent=="Cloud");{
	head.textcontent="java";
	head.style.coloe="blue";
	head.style.FontFamily="Century Gopthic";
}
else{
	head.textContent="Colud";
	head.style.color="red";
	head.style.FontFamily="arial";
}

	
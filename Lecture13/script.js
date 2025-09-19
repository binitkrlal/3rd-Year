let name1=prompt("enter your name");
console.log(name1);
let menu=["butter chicken","tandoori chicken","mutton karahi","butter roti","naan"];
let inp=prompt("enter fav food");
for(let i=0;i<menu.length;i++)
{
    if(inp.toLowerCase()==menu[i])
    {
        flag=true;
        break;
    }    
}
if(flag)
    alert("food availabel");
else
    alert("food unavailabel");
console.log();
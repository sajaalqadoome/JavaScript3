let number=[2,5,100];
//1
let Result=number.map(function(num)
{
    return num*2;
});
document.writeln(Result);
document.writeln("<br>")
//2
let str=number.map(function(item)
{
    return item.toString();
});
document.writeln(str);
document.writeln("<br>")
//3
let Name=["saja","rana","alaa","ali"];
let cap=Name.map(function(name)
{
    return name.charAt(0).toUpperCase()+name.slice(1);
});
document.writeln("<br>")
document.writeln(cap);
//4
let people = [
  { name: "Angelina Jolie ", age: 80 },
  { name: "Eric Jones ", age: 2 },
  { name: "Paris Hilton ", age: 5 },
  { name: "Kayne West ", age: 16 },
  { name: "Bob Ziroll ", age: 100 }
];
let printName=people.map(function(item)
{
return item.name;
});
document.writeln("<br>")
document.writeln(printName);

//5
let cheak=people.map(function(age)
{
if(age.age>18)
{
    return age.name +"Can go to the Matrix"+"<br>";
}
else
{
    return age.name+"is under age !!"+"<br>";
}

});
document.writeln("<br>")
document.writeln("<br>")
document.writeln(cheak);
document.writeln("<br>")
//6
let Edit=people.map(function(item)
{
    return "<h1>"+item.name+"</h1>"+"<h2>"+item.age+"</h2>";
}
);
document.writeln("<br>")
document.writeln("<br>")
document.writeln(Edit);
document.writeln("<br>")
document.writeln("<br>")

//7
function DoubleArray(arr)
{
    return arr.map(function(item)
{return item*2;});
}
document.writeln("<br>")
document.writeln(DoubleArray([1,2,3]));
document.writeln("<br>")
document.writeln(DoubleArray([-1,-2,-3]));
//8
function valTimesIndex(arr)
{
    return arr.map(function(item,index)
    {
        return item*index;
    });
}
document.writeln("<br>");
document.writeln(valTimesIndex([1,2,3]));
document.writeln("<br>");
//9
function extractKey(arrx,Key){
    return arrx.map(function(item)
{
    return item[Key];
})
}
document.writeln(extractKey([{name: 'Elie'},{name: 'Tim'},
    {name: 'matt'},
    {name: 'Colt'}],'name'));
    document.writeln("<br>");
//10
function extractFullName(arrFullName)
{
return arrFullName.map(function(item) {
    return item.first +" "+item.last;
});
}
document.writeln("-------------------------------"+"<br>")
document.writeln(
  extractFullName([
    {first: 'Elie', last:"Schoppik"}, 
    {first: 'Tim', last:"Garcia"}, 
    {first: 'Matt', last:"Lane"}, 
    {first: 'Colt', last:"Steele"}
  ]).join('<br>')
);
document.writeln("<br>"+"-------------------------------"+"<br>")
function doubleValues(arr)
{
    return arr.map(function(item)
{
    return item*2;
}
)
}
document.writeln(doubleValues([1,2,3]));
document.writeln("<br>"+"-------------------------------"+"<br>")
document.writeln(doubleValues([5,1,2,3,10]));

//
function onlyEvenValues(arr)
{
    return arr.map(function(item)
{
    if(item%2==0)
    {
        return item+"<br>";
    }
}
)
}
document.writeln("<br>"+"-------------------------------"+"<br>")

document.writeln("Even Number="+onlyEvenValues([1,2,3])+"<br>");
document.writeln("Even Number="+onlyEvenValues([5,1,2,3,10])+"<br>");
//
function showFirstAndLast(arr)
{
    return arr.map(function(item){
    return item[0] + item[item.length - 1];
  });
}
document.writeln("<br>"+"-------------------------------"+"<br>")
document.writeln(showFirstAndLast(['colt','matt', 'tim', 'udemy'])+"<br>")
document.writeln(showFirstAndLast(['hi', 'goodbye', 'smile'])+"<br>")
document.writeln("<br>"+"-------------------------------"+"<br>")
//
function addKeyAndValue(arr,key,value)
{
    return arr.map(function(item){
        item[key]=value;
        return item;
    });
}
console.log(
  addKeyAndValue(
    [{name: 'Elie'}, {name: 'Tim'}, {name: 'Matt'}, {name: 'Colt'}], 
    'title', 
    'instructor'
  )
);
//
function vowelCount(str)
{
    const vowels="aeiou";
    const Result={};
      
  str.toLowerCase().split('').forEach(function(char){
    if(vowels.includes(char)){
      if(Result[char]){
        Result[char] += 1;
      } else {
        Result[char] = 1;
      }
    }
  });
  
  return Result;
}

console.log(vowelCount('Elie')); 


console.log(vowelCount('Tim')); 


console.log(vowelCount('Matt')); 


console.log(vowelCount('hmmm')); 

console.log(vowelCount('I Am awesome and so are you')); 


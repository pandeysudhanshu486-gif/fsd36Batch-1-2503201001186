const fs=require('fs');
//create a file
fs.writeFile("student.txt","Hello world ",(err)=>{
    if(err) {
        console.log(err);
    } else {
        console.log('File created');
    }

});
//reading a file content
fs.readFile("student.txt","utf-8",(err,data )=>{
    if(err) {
        console.log(err);
    } else {
        console.log('File content ');
        console.log(data);
    }
});
//update a file content 
fs.appendFile("student.txt","This is a new content",(err)=>{
    if(err) throw err;
         else 
        console.log('File updated');
    
});

//delete a file
fs.unlink("student.txt",(err)=>{
    if(err) throw err;
    else 
    console.log('File deleted');   
});
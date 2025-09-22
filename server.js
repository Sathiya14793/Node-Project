// Maths Calculation to read from another file
const formula =require('./Calculation')
console.log(formula.add(2,5));
console.log(formula.sub(2,5));
console.log(formula.mul(2,5));
console.log(formula.div(2,5));

// File system

const fs=require('node:fs');
const path=require('path')

// Read an existing file
fs.readFile(path.join(__dirname,'files','text-file.txt'),'utf-8',(err,data)=>{
    if(err){
        throw err;
    }
    else{
        console.log(data)
    };
})

//write to an existing file
fs.writeFile(path.join(__dirname, 'files', 'created-file.txt'),'This is an created file from write file function from code',err=>{
if(err){
    throw err;
};
console.log('File writing completed')
});

fs.appendFile(path.join(__dirname,'files','created-file.txt'),'\n This is an appended text from append file function',err=>{
    if(err){
        throw err;
    }
    else{
        console.log("Appending file completed")
    }
})


process.on('uncaughtException',err=>{
    console.log('Exception: '+err);
    process.exit(1)
})




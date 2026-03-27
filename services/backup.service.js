const {exec} = require('child_process');
const fs = require('fs')
const path = require('path')

exports.createBackup = () => {
    const timeStamp = new Date().toISOString().replace(/[:.]/g,'-');
    const backupFolder = path.join(__dirname, '..','backups',`backup-${timeStamp}`);
    if(!fs.existsSync(backupFolder)){
        fs.mkdirSync(backupFolder,{recursive:true});
    }
    const mongoURI = process.env.MONGO_URI;
    const command = `mongodump --uri="${mongoURI}" --out="${backupFolder}" --gzip`;
    exec(command,(error,stdout,stderr)=>{
        if(error){
            console.log(`Error creating backup: ${error.message}`);
        }
        else{
            console.log(`Backup created successfully`);
        }
    })
}
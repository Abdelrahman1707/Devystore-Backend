const {exec} = require('child_process');
const path = require('path')

exports.restoreBackup = (folderName) => {
    const backupPath = path.join(__dirname,'..','backups',folderName,
        process.env.DB_NAME);
    const mongoURI = process.env.MONGO_URI;
    const command = `mongorestore --uri="${mongoURI}" --drop --gzip "${backupPath}"`;
    exec(command,(error,stdout,stderr)=>{
        if(error){
            console.log(`Error restoring backup: ${error.message}`);
        }
        else{
            console.log(`Backup restored successfully`);
        }
    })

}
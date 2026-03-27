const {createBackup} = require('../services/backup.service');
const {restoreBackup} = require('../services/restore.services');

exports.createBackup = (req,res)=>{
    try {
        createBackup();
        res.status(201).json({message:'Backup created successfully'});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

exports.restoreBackup = (req,res)=>{
    try {
        restoreBackup(req.params.folderName);
        res.status(200).json({message:'Backup restored successfully'});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
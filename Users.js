const express=require('express')
const router=express.Router()

router.get('/user',(req,res)=>{
    res.send("message: Users API working")
});
router.post('/user', (req, res) => {
    const { name, role } = req.body
    res.json({name,role})
})

module.exports=router;
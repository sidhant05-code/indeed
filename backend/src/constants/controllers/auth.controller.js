
const register = async (req, res) => {
    const {firstName,lastName,email,role} = req.body;

    const userExists = User.findone(email);
    if(userExists){
        return res.status(400)
            
        ).json({message:"user already exists"})
    }
}
function addUser(username, password, email)
{
  let requestSchema = {
    username: username, 
    password: password, 
    email: email
  }
  return res.json(requestSchema); 
}

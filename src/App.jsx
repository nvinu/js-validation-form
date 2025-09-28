import { useEffect, useState } from "react"

function App() {
  const [user, setUser] = useState({ firstname: "", email: "", password: "" })
  const [error, setErrors] = useState({})
  const [isSubmit, setIsSubmit] = useState(false)

  const handleInputChange = (e) => {


    const { name, value } = e.target

    setUser((prev) => ({ ...prev, [name]: value }))
  }


  const findErrror = (user) => {
    let errror = {}
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i

    if (!user.firstname) {
      errror.firstname = "firstname cannot be empty"
    }
    if (!user.email) {
      errror.email = "email cannot be empty"
    } else if (!regex.test(user.email)) {
      errror.email = "email is not valid"
    }
    if (!user.password) {
      errror.password = "password cannot be empty"
    } else if (user.password.length < 4) {
      errror.password = "password must be greater than 4 character"
    } else if (user.password.length > 10) {
      errror.password = "passowrd must be less than 10 character"
    }

    return errror
  }


  useEffect(() => {
    if (Object.keys(error).length === 0 && isSubmit) {
      console.log(user);
    }
  }, [error])
  const handleFormSubmit = (e) => {
    e.preventDefault()
    setErrors(findErrror(user))
    setIsSubmit(true)

  }
  return (
    <div className="flex justify-center items-center flex-col gap-6 shadow-lg shadow-red-400  rounded-4xl p-10" >
      <h1 className="text-[5vw]">Registration Form</h1>

      <form onSubmit={handleFormSubmit} className="p-7 rounded-2xl flex  justify-center flex-col gap-5 ">
        <div className="flex justify-center items-start flex-col gap-2">
          <div className="grid grid-col-1 gap-2 relative" >
            <input type="text" id="firstname" name="firstname" placeholder="firstname" onChange={handleInputChange} value={user.firstname} className="w-[50vw] peer outline-0 border-2 rounded-2xl px-3 pt-2 p-2 placeholder:opacity-0 focus:placeholder-opacity-100 focus:border-red-200 transition" />
            <label className="absolute top-2 left-2.5 peer-focus:top-[-12px] peer-focus:px-2 peer-focus:transition-all duration-1000" htmlFor="firstname">FirstName</label>
          </div>
          <p>{error.firstname}</p>
        </div>

        <div className="flex justify-center items-start flex-col gap-2">
          <div className="grid grid-col-1 gap-2 relative" >
            <input type="text" id="email" name="email" placeholder="email" onChange={handleInputChange} value={user.email} className="w-[50vw] peer outline-0 border-2 rounded-2xl px-3 pt-2 p-2 placeholder:opacity-0 focus:placeholder-opacity-100 focus:border-red-200 transition" />
            <label className="absolute top-2 left-2.5 peer-focus:top-[-12px] peer-focus:px-2 peer-focus:transition-all duration-1000" htmlFor="email">Email</label>
          </div>
          <p>{error.email}</p>
        </div>

        <div className="flex justify-center items-start flex-col gap-2">
          <div className="grid grid-col-1 gap-2 relative" >
            <input type="text" id="password" name="password" placeholder="password" onChange={handleInputChange} value={user.password} className="w-[50vw] peer outline-0 border-2 rounded-2xl px-3 pt-2 p-2 placeholder:opacity-0 focus:placeholder-opacity-100 focus:border-red-200 transition" />
            <label className="absolute top-2 left-2.5 peer-focus:top-[-12px] peer-focus:px-2 peer-focus:transition-all duration-1000" htmlFor="password">Password</label>
          </div>
          <p>{error.password}</p>
        </div>

        <div >
          <button className="w-[20vw] border-2  p-2.5 rounded-3xl ">Submit</button>
        </div>
      </form>
    </div>
  )
}


export default App
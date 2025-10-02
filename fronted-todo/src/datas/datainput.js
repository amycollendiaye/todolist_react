 import enums from "./enums";
export const inputLogin=
    {
        id:"login",
        name:"login",
        placeholder:`Veuillez saisir votre ${enums.login}`,
         type:'text',
         classe:"w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"

    }

export const lastname=
    {
        id:"name",
        name:"name",
        placeholder:`Veuillez saisir votre ${enums.nom}`,
         type:'text',
         classe:"w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"

    }
    export const nameUser=
    {
        id:"name",
        name:"name",
        placeholder:`Veuillez saisir votre ${enums.loginRegister}`,
         type:'text',
         classe:"w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"

    }
    


export const inputPwd=
    {
        id:"password",
        name:"password",
        placeholder:`Veuillez saisir votre ${enums.pwd}`,
        classe:"w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"


    }
    export const inputPwdTrue=
    {
        id:"passwordtrue",
        name:"password",
        placeholder:`Veuillez saisir votre ${enums.pwdtTue}`,
        classe:"w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"


    }
export  const buttonLogin={
    id:"connecter",
    type:'submit',
    name:'Se connecter',
     classe:"w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg"

}
export  const buttonRegister={
    id:"register",
    type:'submit',
    name:"S'inscrire",
    classe:"w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg"

}


import validator from 'validator';


export class Validation {

    private username: string;
    private password: string;

    constructor (username: string, password: string) {

        this.username = username;
        this.password = password;

    }

    public usernameValidation = () => {

        if (!validator.isLength(this.username, { min: 3 })) return false;
        return true;

    }

    public passwordValidation = () => {

        if (!validator.isLength(this.password, { min: 8 })) return false;
        
        const isUpperCase = /[A-Z]/.test(this.password);
        const isLowerCase = /[a-z]/.test(this.password);
        const isNumber = /[0-9]/.test(this.password);
        const isSymbol = /[`~!@#$%^&*()_+=-}{|/?.>,<}]/.test(this.password);

        if (!isUpperCase || !isLowerCase || !isNumber || !isSymbol) return false;

        return true;

    }

    public validation = () => {

        const usernameValidator = this.usernameValidation();
        const passwordValidator = this.passwordValidation();

        if (!usernameValidator || !passwordValidator) return false;

        return true;

    }

}
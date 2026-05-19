export const useAuthValidation = () => {
  
  const validateName = (name: string, fieldName: string): { isValid: boolean; errorMessage: string | null } => {
    if (!name || !name.trim()) {
      return { isValid: false, errorMessage: `${fieldName} обязательно для заполнения` }
    }
    
    const trimmedName = name.trim()
    
    const lettersOnly = /^[A-Za-zА-Яа-я]+$/.test(trimmedName)
    if (!lettersOnly) {
      return { isValid: false, errorMessage: `${fieldName} должно содержать только буквы` }
    }
    
    const firstChar = trimmedName[0]
    const restChars = trimmedName.slice(1)
    
    const isFirstLetterUpper = firstChar === firstChar?.toLocaleUpperCase()
    const isRestLower = restChars === restChars.toLocaleLowerCase()
  
    if (trimmedName.length === 1) {
      if (!isFirstLetterUpper) {
        return { isValid: false, errorMessage: `${fieldName} должно начинаться с заглавной буквы` }
      }
      return { isValid: true, errorMessage: null }
    }
    
    if (!isFirstLetterUpper || !isRestLower) {
      return { isValid: false, errorMessage: `${fieldName} должно начинаться с заглавной буквы, остальные строчные` }
    }
    
    return { isValid: true, errorMessage: null }
  }

  const validateEmail = (email: string): { isValid: boolean; errorMessage: string | null } => {
    if (!email || !email.trim()) {
      return { isValid: false, errorMessage: 'Email обязателен для заполнения' }
    }
    
    const trimmedEmail = email.trim()
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      return { isValid: false, errorMessage: 'Введите корректный email (пример: name@domain.com)' }
    }
    
    return { isValid: true, errorMessage: null }
  }

  const validatePhone = (phone: string): { isValid: boolean; errorMessage: string | null } => {
    if (!phone || !phone.trim()) {
      return { isValid: false, errorMessage: 'Телефон обязателен для заполнения' }
    }
    
    const trimmedPhone = phone.trim()
    const phoneRegex = /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/
    const digitsOnly = trimmedPhone.replace(/\D/g, '')
    
    if (!phoneRegex.test(trimmedPhone) || digitsOnly.length < 10 || digitsOnly.length > 11) {
      return { isValid: false, errorMessage: 'Введите корректный номер телефона (10-11 цифр)' }
    }
    
    return { isValid: true, errorMessage: null }
  }

  const validatePassword = (password: string): { isValid: boolean; errorMessage: string | null } => {
    if (!password) {
      return { isValid: false, errorMessage: 'Пароль обязателен для заполнения' }
    }
    
    if (password.length < 6) {
      return { isValid: false, errorMessage: 'Пароль должен содержать минимум 6 символов' }
    }
    
    if (password.length > 20) {
      return { isValid: false, errorMessage: 'Пароль должен содержать максимум 20 символов' }
    }
    
    return { isValid: true, errorMessage: null }
  }

  const validateConfirmPassword = (password: string, confirmPassword: string): { isValid: boolean; errorMessage: string | null } => {
    if (!confirmPassword) {
      return { isValid: false, errorMessage: 'Подтверждение пароля обязательно' }
    }
    
    if (password !== confirmPassword) {
      return { isValid: false, errorMessage: 'Пароли не совпадают' }
    }
    
    return { isValid: true, errorMessage: null }
  }

  const validateRegisterForm = (formData: {
    firstName: string
    lastName: string
    email: string
    phone: string
    password: string
    confirmPassword: string
  }) => {
    const firstNameValidation = validateName(formData.firstName, 'Имя')
    const lastNameValidation = validateName(formData.lastName, 'Фамилия')
    const emailValidation = validateEmail(formData.email)
    const phoneValidation = validatePhone(formData.phone)
    const passwordValidation = validatePassword(formData.password)
    const confirmPasswordValidation = validateConfirmPassword(formData.password, formData.confirmPassword)

    return {
      isValid: firstNameValidation.isValid && lastNameValidation.isValid && emailValidation.isValid && phoneValidation.isValid && passwordValidation.isValid && confirmPasswordValidation.isValid,
      errors: {
        firstName: firstNameValidation.errorMessage,
        lastName: lastNameValidation.errorMessage,
        email: emailValidation.errorMessage,
        phone: phoneValidation.errorMessage,
        password: passwordValidation.errorMessage,
        confirmPassword: confirmPasswordValidation.errorMessage
      }
    }
  }

  const validateLoginForm = (formData: { email: string; password: string }) => {
    const emailValidation = validateEmail(formData.email)
    const passwordValidation = validatePassword(formData.password)

    return {
      isValid: emailValidation.isValid && passwordValidation.isValid,
      errors: {
        email: emailValidation.errorMessage,
        password: passwordValidation.errorMessage
      }
    }
  }

  return {
    validateName,
    validateEmail,
    validatePhone,
    validatePassword,
    validateConfirmPassword,
    validateRegisterForm,
    validateLoginForm
  }
}
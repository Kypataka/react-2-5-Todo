import styles from './Form.module.css';
import { useState, useRef } from 'react';

export const App = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [rePassword, setRePassword] = useState('');
	const [errors, setErrors] = useState({});
	const submitButtonRef = useRef(null);

	const validateEmail = (email) => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!email) return 'Нужно ввести email адрес';
		if (!emailRegex.test(email)) return 'Введите корректный email';
		return '';
	};

	const validatePassword = (password) => {
		if (!password) return 'Нужно ввести пароль';
		if (password.length < 6) return 'Пароль должен быть не менее 6 символов';
		return '';
	};

	const validateRePassword = (password, rePassword) => {
		if (!rePassword) return 'Нужно ввести пароль ещё раз';
		if (password !== rePassword) return 'Пароли не совпадают';
		return '';
	};

	const isFormValid = () => !errors.email && !errors.password && !errors.rePassword;

	const handleInputChange = (fieldName, value) => {

		if (fieldName === 'email') setEmail(value);
		if (fieldName === 'password') setPassword(value);
		if (fieldName === 'rePassword') setRePassword(value);

		const emailError = fieldName === 'email' ? validateEmail(value) : validateEmail(email);
		const passwordError = fieldName === 'password' ? validatePassword(value) : validatePassword(password);
		const rePasswordError = fieldName === 'rePassword'
			? validateRePassword(password, value)
			: validateRePassword(password, rePassword);

		setErrors({
			email: emailError,
			password: passwordError,
			rePassword: rePasswordError
		});

		if (isFormValid() && submitButtonRef.current) {
			submitButtonRef.current.focus();
		}
	};

	const handleSubmit = (event) => {
		event.preventDefault();

		const finalEmailError = validateEmail(email);
		const finalPasswordError = validatePassword(password);
		const finalRePasswordError = validateRePassword(password, rePassword);

		const finalErrors = {
			email: finalEmailError,
			password: finalPasswordError,
			rePassword: finalRePasswordError
		};

		setErrors(finalErrors);

		if (!finalEmailError && !finalPasswordError && !finalRePasswordError) {
			console.log('Данные формы', { email, password, rePassword });
			alert('Регистрация успешна!');
		}
	};

	return (
		<div className={styles.container}>
			<form className={styles.form} onSubmit={handleSubmit} noValidate>
				<label className={styles.label} htmlFor="email">
					Почта
				</label>
				<input
					className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
					type="email"
					id="email"
					placeholder="введите почту"
					autoComplete="email"
					required
					value={email}
					onChange={(e) => handleInputChange('email', e.target.value)}
				/>
				{errors.email && <span className={styles.errorMessage}>{errors.email}</span>}

				<label className={styles.label} htmlFor="password">
					Пароль
				</label>
				<input
					className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
					type="password"
					id="password"
					placeholder="введите пароль"
					autoComplete="new-password"
					required
					value={password}
					onChange={(e) => handleInputChange('password', e.target.value)}
				/>
				{errors.password && <span className={styles.errorMessage}>{errors.password}</span>}

				<label className={styles.label} htmlFor="rePassword">
					Подтверждение пароля
				</label>
				<input
					className={`${styles.input} ${errors.rePassword ? styles.inputError : ''}`}
					type="password"
					id="rePassword"
					placeholder="повтор пароля"
					autoComplete="new-password"
					required
					value={rePassword}
					onChange={(e) => handleInputChange('rePassword', e.target.value)}
				/>
				{errors.rePassword && <span className={styles.errorMessage}>{errors.rePassword}</span>}

				<button
					ref={submitButtonRef}
					className={styles.submitButton}
					type="submit"
					disabled={!isFormValid()}
				>
					Зарегистрироваться
				</button>
			</form>
		</div>
	);
};

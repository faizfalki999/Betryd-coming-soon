import React, { useEffect, useRef, useState } from 'react';
import { submitSubscriber } from '../utils/subscribe';

interface SignupFormProps {
  onSuccess: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const doneRef = useRef<HTMLHeadingElement>(null);

  // The submit button disappears on success, so move focus to the confirmation
  useEffect(() => {
    if (isSubmitted) doneRef.current?.focus();
  }, [isSubmitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    setErrorMessage('');

    const res = await submitSubscriber({ name: name.trim(), email: email.trim() });
    setIsLoading(false);

    if (res.success) {
      setIsSubmitted(true);
      onSuccess();
    } else {
      setErrorMessage(res.message || 'That didn’t go through. Please try again.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="label label-done">
        <h2 ref={doneRef} tabIndex={-1}>You’re on the list, {name.trim()}.</h2>
        <p>We’ll write to <strong>{email.trim()}</strong> with early access and launch updates.</p>
      </div>
    );
  }

  return (
    <form className="label" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="signup-name">Name</label>
        <input
          id="signup-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={errorMessage ? 'signup-error' : undefined}
        />
      </div>
      {errorMessage && <p id="signup-error" className="error" role="alert">{errorMessage}</p>}
      <button type="submit" disabled={isLoading}>{isLoading ? 'Signing up…' : 'Sign up'}</button>
      <p className="fine">By signing up, you agree to receive Betryd launch updates. Unsubscribe anytime.</p>
    </form>
  );
};

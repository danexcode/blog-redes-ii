import { FormEvent, useState } from 'react';

export default function CreateForm({ dispatch }) {
  const [url, setUrl] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUrl(value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: "ADD", data: url });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={url} onChange={handleChange} type="text" />
      <button>Create URL</button>
    </form>
  );
}

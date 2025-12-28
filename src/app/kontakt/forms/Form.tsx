'use client';

import { ArrowRightCircleIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';

/**
 * Order form component at contact page
 */
export default function Form() {
  const flavours = ['Vanilka', 'Čokoláda', 'Jahoda', 'Mango', 'Pistácie', 'Slaný karamel', 'Kokos'];

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    ic: '',
    portions: 1,
    flavour: flavours[0],
    note: '',
    agree: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Objednávka odeslána!\n\n' + JSON.stringify(form, null, 2));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className='mx-auto max-w-3xl gap-6 rounded-3xl bg-pink-50 p-8 md:grid'>
      {/* Name */}
      <div className='flex flex-col'>
        <label className='mb-2 font-semibold text-pink-500'>Jméno</label>
        <input
          type='text'
          name='name'
          value={form.name}
          onChange={handleChange}
          required
          className='rounded-xl border border-pink-200 p-3 focus:ring-2 focus:ring-pink-300 focus:outline-none'
        />
      </div>

      {/* Email */}
      <div className='flex flex-col'>
        <label className='mb-2 font-semibold text-pink-500'>Email</label>
        <input
          type='email'
          name='email'
          value={form.email}
          onChange={handleChange}
          required
          className='rounded-xl border border-pink-200 p-3 focus:ring-2 focus:ring-pink-300 focus:outline-none'
        />
      </div>

      {/* Telefon */}
      <div className='flex flex-col'>
        <label className='mb-2 font-semibold text-pink-500'>Telefon</label>
        <input
          type='tel'
          name='phone'
          value={form.phone}
          onChange={handleChange}
          placeholder='+420 123 456 789'
          required
          className='rounded-xl border border-pink-200 p-3 focus:ring-2 focus:ring-pink-300 focus:outline-none'
        />
      </div>

      {/* ICO */}
      <div className='flex flex-col'>
        <label className='mb-2 font-semibold text-pink-500'>IČO</label>
        <input
          type='number'
          name='ic'
          value={form.ic}
          onChange={handleChange}
          placeholder='12345678'
          required
          className='rounded-xl border border-pink-200 p-3 focus:ring-2 focus:ring-pink-300 focus:outline-none'
        />
      </div>

      {/* Portions */}
      <div className='flex flex-col'>
        <label className='mb-2 font-semibold text-pink-500'>Počet porcí</label>
        <input
          type='number'
          name='portions'
          value={form.portions}
          min={1}
          onChange={handleChange}
          className='rounded-xl border border-pink-200 p-3 focus:ring-2 focus:ring-pink-300 focus:outline-none'
        />
      </div>

      {/* Flavour */}
      <div className='flex flex-col'>
        <label className='mb-2 font-semibold text-pink-500'>Příchuť</label>
        <select
          name='flavour'
          value={form.flavour}
          onChange={handleChange}
          className='rounded-xl border border-pink-200 p-3 focus:ring-2 focus:ring-pink-300 focus:outline-none'>
          {flavours.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {/* Note */}
      <div className='col-span-2 flex flex-col'>
        <label className='mb-2 font-semibold text-pink-500'>Poznámka</label>
        <textarea
          name='note'
          value={form.note}
          onChange={handleChange}
          rows={4}
          className='rounded-xl border border-pink-200 p-3 focus:ring-2 focus:ring-pink-300 focus:outline-none'></textarea>
      </div>

      {/* Checkbox agreement */}
      <div className='col-span-2 flex items-center'>
        <input
          type='checkbox'
          name='agree'
          checked={form.agree}
          onChange={handleChange}
          required
          className='mr-3 h-5 w-5 accent-pink-400'
        />
        <label className='font-medium text-pink-500'>Souhlasím se zpracováním osobních údajů</label>
      </div>

      {/* Submit button */}
      <div className='col-span-2 text-center'>
        <button
          type='submit'
          className='mt-4 inline-flex items-center gap-x-3 rounded-full bg-pink-100 px-6 py-3 text-xl font-bold text-pink-400 duration-150 hover:bg-pink-200'>
          Odeslat objednávku
          <ArrowRightCircleIcon className='h-6 w-6 text-pink-400' />
        </button>
      </div>
    </form>
  );
}

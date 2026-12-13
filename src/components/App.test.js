import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import App from './App';

it('preserves department/subject selection and invalid-form feedback', () => {
  const div = document.createElement('div');
  document.body.appendChild(div);
  let app;
  act(() => { app = ReactDOM.render(<App />, div); });
  expect(div.querySelectorAll('select[name="Select department"]')).toHaveLength(4);
  const department = div.querySelector('select[name="Select department"]');
  act(() => {
    department.value = department.options[1].value;
    department.dispatchEvent(new Event('change', { bubbles: true }));
  });
  expect(div.querySelector('select[name="Select subject"]').options.length).toBeGreaterThan(1);
  act(() => div.querySelector('#submit-button').click());
  expect(app.state.isProcessed).toBe(false);
  expect(app.state.modal).not.toBeNull();
  act(() => ReactDOM.unmountComponentAtNode(div));
  div.remove();
});

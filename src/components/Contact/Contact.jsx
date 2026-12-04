import { useDispatch } from 'react-redux';
import { FaPhone, FaUser } from 'react-icons/fa6';
import { deleteContact } from '../../redux/contactsSlice.js';
import css from './Contact.module.css';

const Contact = ({ contact: { id, name, number } }) => {
  const dispatch = useDispatch();

  return (
    <div className={css.contact}>
      <div className={css.info}>
        <p className={css.text}>
          <FaUser className={css.icon} aria-hidden="true" />
          {name}
        </p>
        <p className={css.text}>
          <FaPhone className={css.icon} aria-hidden="true" />
          {number}
        </p>
      </div>
      <button
        className={css.button}
        type="button"
        onClick={() => dispatch(deleteContact(id))}
      >
        Delete
      </button>
    </div>
  );
};

export default Contact;

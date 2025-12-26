import React, { useState } from 'react';
import styles from '../Remapping/RemappingForm.module.css';
import Dropdown from 'widgets/Dropdown/Dropdown';
import Inputbox from 'widgets/Inputbox/InputBox';

const UnmappingForm = ({ employee }) => {
  const [formData, setFormData] = useState({
    toDate: '',
    location: 'Hyderabad',
    sharedCampuses: 'Infinity Towers',
    manager: 'Venkat',
    reportingManager: 'Venkat',
    remarks: ''
  });

  const locations = ['Hyderabad', 'Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Pune'];
  const sharedCampuses = ['Infinity Towers', 'Tech Park', 'Business Center', 'Corporate Hub'];
  const managers = ['Venkat', 'Vamsi Ramana', 'Raja', 'Kavitha Rao', 'Ramesh Iyer', 'Sunita Desai'];
  const reportingManagers = ['Venkat', 'Vamsi Ramana', 'Raja', 'Kavitha Rao', 'Ramesh Iyer', 'Sunita Desai'];

  // Define form fields configuration
  const formFields = [
    {
      type: 'input',
      name: 'toDate',
      label: 'To Date',
      inputType: 'date',
      placeholder: 'Select Date'
    },
    {
      type: 'dropdown',
      name: 'location',
      label: 'Location',
      options: locations,
      value: formData.location
    },
    {
      type: 'dropdown',
      name: 'sharedCampuses',
      label: 'Shared Campuses',
      options: sharedCampuses,
      value: formData.sharedCampuses
    },
    {
      type: 'dropdown',
      name: 'manager',
      label: 'Manager',
      options: managers,
      value: formData.manager
    },
    {
      type: 'dropdown',
      name: 'reportingManager',
      label: 'Reporting Manager',
      options: reportingManagers,
      value: formData.reportingManager
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Unmapping form submitted:', formData);
  };

  return (
    <div className={styles.remappingFormSection}>
      <h3 className={styles.remappingTitle}>Un-Mapping</h3>
      <form className={styles.remappingForm} onSubmit={handleSubmit}>
        {formFields.map((field) => (
          <div key={field.name} className={styles.formGroup}>
            {field.type === 'dropdown' ? (
              <Dropdown
                dropdownname={field.label}
                results={field.options}
                value={field.value}
                name={field.name}
                onChange={handleInputChange}
                dropdownsearch={false}
              />
            ) : (
              <Inputbox
                label={field.label}
                id={field.name}
                name={field.name}
                type={field.inputType}
                value={formData[field.name]}
                onChange={handleInputChange}
                placeholder={field.placeholder}
                inputRule="none"
              />
            )}
          </div>
        ))}

        <div className={styles.formGroup}>
          <label htmlFor="remarks">Remarks</label>
          <textarea
            id="remarks"
            name="remarks"
            value={formData.remarks}
            onChange={handleInputChange}
            placeholder="Enter Remarks"
            rows="4"
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.confirmButton}>
            Unmap
          </button>
        </div>
      </form>
    </div>
  );
};

export default UnmappingForm;


import React, { useState, useMemo } from 'react';
import styles from './AddNewEmployeePopup.module.css';
import EmployeeCard from 'widgets/ManagerMappingAndUnmappingWidgets/EmployeeCard/EmployeeCard';
import SearchBox from 'widgets/Searchbox/Searchbox';
import { generateEmployee } from '../../../utils/employeeDataGenerator';
import profilePhoto from 'assets/ManagerMappingAndUnmappingAssets/profilePhoto.svg';

const searchIcon = (
  <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M15.5677 14.6599L12.336 11.4134C13.0024 10.5599 13.4033 9.48326 13.4033 8.31873C13.4033 5.5151 11.1223 3.23413 8.31875 3.23413C5.51522 3.23413 3.23425 5.5151 3.23425 8.31863C3.23425 11.1173 5.51522 13.3981 8.31875 13.3981C9.43346 13.3981 10.4604 13.0365 11.298 12.4244L14.5441 15.6754C14.6796 15.8162 14.8675 15.8851 15.0584 15.8851C15.482 15.8851 15.7658 15.5613 15.7658 15.1628C15.7658 14.9659 15.6964 14.7939 15.5677 14.6599ZM4.26625 8.31863C4.26625 6.08371 6.08373 4.26613 8.31875 4.26613C10.5537 4.26613 12.3663 6.08361 12.3663 8.31863C12.3663 10.5487 10.5537 12.3661 8.31875 12.3661C6.08373 12.3661 4.26625 10.5487 4.26625 8.31863Z"
      fill="#A1A5B0" 
      stroke="#A1A5B0" 
      strokeWidth="0.101865" 
    />
  </svg>
);

const AddNewEmployeePopup = ({ isOpen, onClose, onAddEmployees }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployees, setSelectedEmployees] = useState(new Set());

  // Generate sample employees for "Recent Search"
  const recentEmployees = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const emp = generateEmployee(i);
      return {
        ...emp,
        image: profilePhoto,
        dept: emp.department,
        level: emp.level,
        status: emp.type
      };
    });
  }, []);

  // Filter employees based on search term
  const filteredEmployees = useMemo(() => {
    if (!searchTerm.trim()) {
      return recentEmployees;
    }
    const term = searchTerm.toLowerCase();
    return recentEmployees.filter(emp => 
      emp.name.toLowerCase().includes(term) ||
      emp.id.toLowerCase().includes(term) ||
      emp.dept.toLowerCase().includes(term)
    );
  }, [searchTerm, recentEmployees]);

  const handleEmployeeSelect = (employee, isSelected) => {
    setSelectedEmployees(prev => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(employee.id);
      } else {
        newSet.delete(employee.id);
      }
      return newSet;
    });
  };

  const handleNext = () => {
    const selected = recentEmployees.filter(emp => selectedEmployees.has(emp.id));
    if (selected.length > 0 && onAddEmployees) {
      onAddEmployees(selected);
    }
    handleCancel();
  };

  const handleCancel = () => {
    setSearchTerm('');
    setSelectedEmployees(new Set());
    onClose();
  };

  if (!isOpen) return null;

  const selectedCount = selectedEmployees.size;

  return (
    <div className={styles.addEmployeePopupOverlay} onClick={handleCancel}>
      <div className={styles.addEmployeePopupContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.addEmployeeSearchContainer}>
          <SearchBox
            placeholder="Search to add Employees for remapping"
            type="rectangle"
            width="100%"
            value={searchTerm}
            onValueChange={setSearchTerm}
          />
        </div>

        <div className={styles.addEmployeeSectionHeader}>
          <span className={styles.sectionTitle}>Recent Search</span>
          {selectedCount > 0 && (
            <span className={styles.selectedCount}>{selectedCount} Selected</span>
          )}
        </div>

        <div className={styles.addEmployeeCardsGrid}>
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              isSelected={selectedEmployees.has(employee.id)}
              onSelect={handleEmployeeSelect}
            />
          ))}
        </div>

        <div className={styles.addEmployeePopupActions}>
          <button className={styles.cancelButton} onClick={handleCancel}>
            Cancel
          </button>
          <button className={styles.nextButton} onClick={handleNext}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddNewEmployeePopup;


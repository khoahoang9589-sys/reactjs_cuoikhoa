import { FiMoon, FiSun } from 'react-icons/fi';
import useTheme from '../customhooks/useTheme';

const ThemeSelector = ({ iconOnly = false }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';

  return (
    <button
      type="button"
      className={`btn btn-sm btn-outline-secondary d-flex align-items-center justify-content-center gap-2 ${
        iconOnly ? '' : 'w-100'
      }`}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {isDark ? <FiSun size={16} aria-hidden="true" /> : <FiMoon size={16} aria-hidden="true" />}
      {!iconOnly && <span>{isDark ? 'Giao diện sáng' : 'Giao diện tối'}</span>}
    </button>
  );
};

export default ThemeSelector;

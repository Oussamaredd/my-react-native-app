// app/context/themeContext.js
import React, { createContext, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { lightTheme, darkTheme } from '../theme/color';


export const ThemeContext = createContext({
  isDarkMode: false,
  setIsDarkMode: () => {},
  theme: lightTheme,
});

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const theme = isDarkMode ? darkTheme : lightTheme;

  const value = useMemo(
    () => ({
      isDarkMode,
      setIsDarkMode,
      theme,
    }),
    [isDarkMode, theme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Palet warna Shiro Modern Clean — putih bersih + indigo, minimalis modern
const colors = {
  background: (opacity = 1) => `rgba(250, 250, 250, ${opacity})`,
  surface: (opacity = 1) => `rgba(243, 243, 243, ${opacity})`,
  border: (opacity = 1) => `rgba(224, 224, 224, ${opacity})`,
  muted: (opacity = 1) => `rgba(158, 158, 158, ${opacity})`,
  text: (opacity = 1) => `rgba(26, 26, 46, ${opacity})`,
  primary: (opacity = 1) => `rgba(75, 108, 183, ${opacity})`,
  accent: (opacity = 1) => `rgba(192, 168, 130, ${opacity})`,
  white: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
};

export default colors;

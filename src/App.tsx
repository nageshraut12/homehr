import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppProvider } from './context/AppContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Tasks from './pages/Tasks';
import Attendance from './pages/Attendance';
import Salary from './pages/Salary';
import Performance from './pages/Performance';
import Leaves from './pages/Leaves';
import AIInsights from './pages/AIInsights';
import Gallery from './pages/Gallery';

const ThemeWrapper: React.FC = () => {
    const { mode } = useTheme();

    const theme = createTheme({
        palette: {
            mode,
            primary: {
                main: mode === 'dark' ? '#90caf9' : '#667eea',
            },
            secondary: {
                main: mode === 'dark' ? '#f48fb1' : '#764ba2',
            },
            background: {
                default: mode === 'dark' ? '#121212' : '#f4f6f9',
                paper: mode === 'dark' ? '#1e1e1e' : '#ffffff',
            },
        },
    });

    return (
        <MuiThemeProvider theme={theme}>
            <CssBaseline />
            <AppProvider>
                <Router>
                    <Layout>
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/employees" element={<Employees />} />
                            <Route path="/tasks" element={<Tasks />} />
                            <Route path="/attendance" element={<Attendance />} />
                            <Route path="/salary" element={<Salary />} />
                            <Route path="/performance" element={<Performance />} />
                            <Route path="/leaves" element={<Leaves />} />
                            <Route path="/ai" element={<AIInsights />} />
                            <Route path="/gallery" element={<Gallery />} />
                        </Routes>
                    </Layout>
                </Router>
            </AppProvider>
        </MuiThemeProvider>
    );
};

function App() {
    return (
        <ThemeProvider>
            <ThemeWrapper />
        </ThemeProvider>
    );
}

export default App;

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import Layout from './components/Layout';
import { AppProvider } from './context/AppContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import AIInsights from './pages/AIInsights';
import Attendance from './pages/Attendance';
import Dashboard from './pages/Dashboard';
import DocumentView from './pages/DocumentView';
import Employees from './pages/Employees';
import MyDetails from './pages/MyDetails';
import Performance from './pages/Performance';
import Salary from './pages/Salary';
import Tasks from './pages/Tasks';
import Absent from './pages/Absent';

const ThemeWrapper = () => {
    const { mode } = useTheme();

    const theme = createTheme({
        typography: {
            fontFamily: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
        },
        shape: {
            borderRadius: 18,
        },
        palette: {
            mode,
            primary: {
                main: '#0f766e',
            },
            secondary: {
                main: '#f97316',
            },
            background: {
                default: mode === 'dark' ? '#08111f' : '#f4efe5',
                paper: mode === 'dark' ? '#101c2f' : '#fffaf1',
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
                            <Route path="/my-details" element={<MyDetails />} />
                            <Route path="/employees" element={<Employees />} />
                            <Route path="/attendance" element={<Attendance />} />
                            <Route path="/performance" element={<Performance />} />
                            <Route path="/tasks" element={<Tasks />} />
                            <Route path="/salary" element={<Salary />} />
                            <Route path="/absent" element={<Absent />} />
                            <Route path="/documents" element={<DocumentView />} />
                            <Route path="/ai-insights" element={<AIInsights />} />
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

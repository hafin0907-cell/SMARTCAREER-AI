import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import CareerAnalysis from './pages/CareerAnalysis'
import CVBuilder from './pages/CVBuilder'
import TestRunner from './pages/TestRunner'

import Tests from './pages/Tests'
import Interview from './pages/Interview'
import Development from './pages/Development'
import Jobs from './pages/Jobs'

function App() {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="analysis" element={<CareerAnalysis />} />
                <Route path="test-runner" element={<TestRunner />} />
                <Route path="cv-builder" element={<CVBuilder />} />
                <Route path="tests" element={<Tests />} />
                <Route path="interview" element={<Interview />} />
                <Route path="jobs" element={<Jobs />} />
                <Route path="development" element={<Development />} />
            </Route>
        </Routes>
    )
}

export default App

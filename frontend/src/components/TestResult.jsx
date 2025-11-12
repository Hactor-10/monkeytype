import React from 'react';
import { RotateCcw, Award, Target, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';

const TestResult = ({ stats, onRestart, timeMode }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#323437] px-4">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-6">
        <div className="flex items-center space-x-2">
          <div className="text-yellow-500 font-bold text-xl">monkeytype</div>
        </div>
        <div className="flex items-center space-x-4 text-gray-500">
          <Button variant="ghost" size="icon" className="hover:text-yellow-500 hover:bg-transparent">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </Button>
          <Button variant="ghost" size="icon" className="hover:text-yellow-500 hover:bg-transparent">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="w-full max-w-3xl">
        <div className="mb-12 text-center">
          <div className="text-8xl font-bold text-yellow-500 mb-4">{stats.wpm}</div>
          <div className="text-2xl text-gray-400">wpm</div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Target className="w-6 h-6 text-gray-500" />
            </div>
            <div className="text-3xl font-bold text-yellow-500">{stats.accuracy}%</div>
            <div className="text-sm text-gray-500 mt-1">accuracy</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Award className="w-6 h-6 text-gray-500" />
            </div>
            <div className="text-3xl font-bold text-gray-400">{stats.correctChars}</div>
            <div className="text-sm text-gray-500 mt-1">correct</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div className="text-3xl font-bold text-red-500">{stats.incorrectChars}</div>
            <div className="text-sm text-gray-500 mt-1">incorrect</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-6 h-6 text-gray-500" />
            </div>
            <div className="text-3xl font-bold text-gray-400">{timeMode}s</div>
            <div className="text-sm text-gray-500 mt-1">time</div>
          </div>
        </div>

        <Card className="bg-[#2c2e31] border-none mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Raw WPM</span>
                <span className="text-gray-300 font-mono">{stats.rawWpm}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Characters</span>
                <span className="text-gray-300 font-mono">
                  {stats.correctChars}/{stats.incorrectChars}/0/0
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Consistency</span>
                <span className="text-gray-300 font-mono">--</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Time</span>
                <span className="text-gray-300 font-mono">{stats.timeElapsed}s</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-center space-x-4">
          <Button
            onClick={onRestart}
            className="flex items-center space-x-2 bg-yellow-500 text-gray-900 font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105"
            size="lg"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Next Test</span>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center space-x-4 px-8 py-6 text-gray-600 text-sm">
        <Button variant="ghost" className="hover:text-gray-400 hover:bg-transparent text-gray-600">contact</Button>
        <Button variant="ghost" className="hover:text-gray-400 hover:bg-transparent text-gray-600">support</Button>
        <Button variant="ghost" className="hover:text-gray-400 hover:bg-transparent text-gray-600">settings</Button>
      </div>
    </div>
  );
};

export default TestResult;

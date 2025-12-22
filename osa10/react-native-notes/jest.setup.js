// Global test cleanup for any pending timers to avoid stray state updates
afterEach(() => {
  try {
    // If fake timers are in use, flush pending timers
    // If available, ensure fake timers are installed and flush pending timers
    if (typeof jest.runOnlyPendingTimers === 'function') {
      if (typeof jest.useFakeTimers === 'function') {
        // install fake timers temporarily to avoid warnings from runOnlyPendingTimers
        jest.useFakeTimers();
      }
      jest.runOnlyPendingTimers();
    }
  } catch (e) {
    // ignore if not using fake timers
  } finally {
    // Restore real timers to avoid affecting other tests
    if (typeof jest.useRealTimers === 'function') {
      jest.useRealTimers();
    }
  }
});

import todoReducer, { 
  addTodo, 
  toggleTodo, 
  deleteTodo, 
  clearCompleted, 
  setFilter, 
  editTodo 
} from '../todoSlice';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('todoSlice', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockReturnValue(null);
    localStorageMock.setItem.mockClear();
  });

  describe('initial state', () => {
    test('should load todos from localStorage', () => {
      const mockTodos = [
        { id: '1', text: 'Test todo', completed: false, createdAt: Date.now() }
      ];
      localStorageMock.getItem.mockReturnValue(JSON.stringify(mockTodos));
      
      const state = todoReducer(undefined, { type: 'unknown' });
      expect(state.todos).toEqual(mockTodos);
    });

    test('should handle localStorage error gracefully', () => {
      localStorageMock.getItem.mockImplementation(() => {
        throw new Error('Storage error');
      });
      
      const state = todoReducer(undefined, { type: 'unknown' });
      expect(state.todos).toEqual([]);
    });

    test('should have default filter as "all"', () => {
      const state = todoReducer(undefined, { type: 'unknown' });
      expect(state.filter).toBe('all');
    });
  });

  describe('addTodo', () => {
    test('should add a new todo', () => {
      const initialState = { todos: [], filter: 'all' };
      const newTodoText = 'New todo';
      
      const newState = todoReducer(initialState, addTodo(newTodoText));
      
      expect(newState.todos).toHaveLength(1);
      expect(newState.todos[0].text).toBe(newTodoText);
      expect(newState.todos[0].completed).toBe(false);
      expect(newState.todos[0].id).toBeDefined();
      expect(newState.todos[0].createdAt).toBeDefined();
    });

    test('should trim whitespace from todo text', () => {
      const initialState = { todos: [], filter: 'all' };
      const newTodoText = '  Todo with spaces  ';
      
      const newState = todoReducer(initialState, addTodo(newTodoText));
      
      expect(newState.todos[0].text).toBe('Todo with spaces');
    });

    test('should save to localStorage', () => {
      const initialState = { todos: [], filter: 'all' };
      
      todoReducer(initialState, addTodo('New todo'));
      
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'todos',
        expect.any(String)
      );
    });
  });

  describe('toggleTodo', () => {
    test('should toggle todo completion status', () => {
      const todo = { id: '1', text: 'Test todo', completed: false, createdAt: Date.now() };
      const initialState = { todos: [todo], filter: 'all' };
      
      const newState = todoReducer(initialState, toggleTodo('1'));
      
      expect(newState.todos[0].completed).toBe(true);
    });

    test('should not affect other todos', () => {
      const todo1 = { id: '1', text: 'Todo 1', completed: false, createdAt: Date.now() };
      const todo2 = { id: '2', text: 'Todo 2', completed: false, createdAt: Date.now() };
      const initialState = { todos: [todo1, todo2], filter: 'all' };
      
      const newState = todoReducer(initialState, toggleTodo('1'));
      
      expect(newState.todos[0].completed).toBe(true);
      expect(newState.todos[1].completed).toBe(false);
    });

    test('should save to localStorage', () => {
      const todo = { id: '1', text: 'Test todo', completed: false, createdAt: Date.now() };
      const initialState = { todos: [todo], filter: 'all' };
      
      todoReducer(initialState, toggleTodo('1'));
      
      expect(localStorageMock.setItem).toHaveBeenCalled();
    });
  });

  describe('deleteTodo', () => {
    test('should remove todo by id', () => {
      const todo1 = { id: '1', text: 'Todo 1', completed: false, createdAt: Date.now() };
      const todo2 = { id: '2', text: 'Todo 2', completed: false, createdAt: Date.now() };
      const initialState = { todos: [todo1, todo2], filter: 'all' };
      
      const newState = todoReducer(initialState, deleteTodo('1'));
      
      expect(newState.todos).toHaveLength(1);
      expect(newState.todos[0].id).toBe('2');
    });

    test('should save to localStorage', () => {
      const todo = { id: '1', text: 'Test todo', completed: false, createdAt: Date.now() };
      const initialState = { todos: [todo], filter: 'all' };
      
      todoReducer(initialState, deleteTodo('1'));
      
      expect(localStorageMock.setItem).toHaveBeenCalled();
    });
  });

  describe('clearCompleted', () => {
    test('should remove all completed todos', () => {
      const todo1 = { id: '1', text: 'Todo 1', completed: true, createdAt: Date.now() };
      const todo2 = { id: '2', text: 'Todo 2', completed: false, createdAt: Date.now() };
      const todo3 = { id: '3', text: 'Todo 3', completed: true, createdAt: Date.now() };
      const initialState = { todos: [todo1, todo2, todo3], filter: 'all' };
      
      const newState = todoReducer(initialState, clearCompleted());
      
      expect(newState.todos).toHaveLength(1);
      expect(newState.todos[0].id).toBe('2');
    });

    test('should save to localStorage', () => {
      const todo = { id: '1', text: 'Test todo', completed: true, createdAt: Date.now() };
      const initialState = { todos: [todo], filter: 'all' };
      
      todoReducer(initialState, clearCompleted());
      
      expect(localStorageMock.setItem).toHaveBeenCalled();
    });
  });

  describe('setFilter', () => {
    test('should change filter', () => {
      const initialState = { todos: [], filter: 'all' };
      
      const newState = todoReducer(initialState, setFilter('active'));
      
      expect(newState.filter).toBe('active');
    });
  });

  describe('editTodo', () => {
    test('should update todo text', () => {
      const todo = { id: '1', text: 'Old text', completed: false, createdAt: Date.now() };
      const initialState = { todos: [todo], filter: 'all' };
      
      const newState = todoReducer(initialState, editTodo({ id: '1', text: 'New text' }));
      
      expect(newState.todos[0].text).toBe('New text');
    });

    test('should trim whitespace', () => {
      const todo = { id: '1', text: 'Old text', completed: false, createdAt: Date.now() };
      const initialState = { todos: [todo], filter: 'all' };
      
      const newState = todoReducer(initialState, editTodo({ id: '1', text: '  New text  ' }));
      
      expect(newState.todos[0].text).toBe('New text');
    });

    test('should save to localStorage', () => {
      const todo = { id: '1', text: 'Old text', completed: false, createdAt: Date.now() };
      const initialState = { todos: [todo], filter: 'all' };
      
      todoReducer(initialState, editTodo({ id: '1', text: 'New text' }));
      
      expect(localStorageMock.setItem).toHaveBeenCalled();
    });
  });
});

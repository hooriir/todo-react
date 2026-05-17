import { useMemo, useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Container from '@mui/material/Container'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import './App.css'
type TodoStatus = '未着手' | '進行中' | '完了'
type FilterStatus = 'すべて' | TodoStatus
type Todo = {
  id: string
  title: string
  status: TodoStatus
  detail: string
  deadline: string
}
const STATUS_OPTIONS: TodoStatus[] = ['未着手', '進行中', '完了']
function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [status, setStatus] = useState<TodoStatus>('未着手')
  const [deadline, setDeadline] = useState('')
  const [filterId, setFilterId] = useState('')
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('すべて')
  const [filterDeadline, setFilterDeadline] = useState('')
  const editingTodo = todos.find((t) => t.id === editingId)
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filterId && !todo.id.includes(filterId)) return false
      if (filterStatus !== 'すべて' && todo.status !== filterStatus) return false
      if (filterDeadline && todo.deadline !== filterDeadline) return false
      return true
    })
  }, [todos, filterId, filterStatus, filterDeadline])
  const resetForm = () => {
    setTitle('')
    setDetail('')
    setStatus('未着手')
    setDeadline('')
    setEditingId(null)
  }


  const handleAdd = () => {
    if (!title.trim()) return
    const newTodo: Todo = {
      id: Math.random().toString(36).slice(2, 8),
      title: title.trim(),
      status,
      detail: detail.trim(),
      deadline,
    }
    setTodos((prev) => [...prev, newTodo])
    resetForm()
  }
  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
    if (editingId === id) resetForm()
  }
  const handleStartEdit = (todo: Todo) => {
    setEditingId(todo.id)
    setTitle(todo.title)
    setDetail(todo.detail)
    setStatus(todo.status)
    setDeadline(todo.deadline)
  }
  const handleUpdate = () => {
    if (!editingId || !title.trim()) return
    setTodos((prev) =>
      prev.map((t) =>
        t.id === editingId
          ? { ...t, title: title.trim(), detail: detail.trim(), status, deadline }
          : t,
      ),
    )
    resetForm()
  }
  return (
    <Container maxWidth="md" className="Container">
      <h1>TODOリスト</h1>
      <section className="todo-form">
        <h2>{editingTodo ? 'TODOを編集' : 'TODOを追加'}</h2>
        <TextField
         label="タイトル"
         sx={{marginBottom: 1, backgroundColor: 'white', borderRadius: 2, border: 'none'}}
         variant="outlined"
         size="small"
         value={title}
         onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          label="詳細"
          sx={{marginBottom: 2, backgroundColor: 'white', borderRadius: 2, border: 'none'}}
          multiline
          rows={4}
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          fullWidth
        />
        <FormControl size="small" sx={{marginBottom: 2, marginRight: 1, backgroundColor: 'white', borderRadius: 2}}>
  <Select
    value={status}
    onChange={(e) => setStatus(e.target.value as TodoStatus)}
  >
    {STATUS_OPTIONS.map((s) => (
      <MenuItem key={s} value={s}>
        {s}
      </MenuItem>
    ))}
  </Select>
</FormControl>
          <TextField
            label=""
            sx={{marginRight: 1, backgroundColor: 'white', borderRadius: 2}}
            type="date"
            size="small"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        {editingTodo ? (
          <>
            <Button variant="contained"sx={{marginRight: 1, backgroundColor:"#165e83"}} color="success" onClick={handleUpdate}>
              更新
            </Button>
            <Button variant="outlined" onClick={resetForm} sx={{backgroundColor:"#fff", borderColor:"#165e83", color:"#165e83"}}>
              キャンセル
            </Button>
          </>
        ) : (
          <Button variant="contained" onClick={handleAdd} sx={{backgroundColor:"#165e83"}}>
            追加
          </Button>
        )}
      </section>
      <section className="todo-filters">
        <h2>絞り込み</h2>
        <TextField
          sx={{marginRight: 1, backgroundColor: 'white', borderRadius: 2}}
          label="ID検索"
          variant="outlined"
          size="small"
          value={filterId}
          onChange={(e) => setFilterId(e.target.value)}
        />
        <FormControl size="small" sx={{marginRight: 1, width: 100, backgroundColor: 'white', borderRadius: 2}}>
          <Select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value as FilterStatus)
            }
          >
            <MenuItem value="すべて">すべて</MenuItem>
            {STATUS_OPTIONS.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <label>
          <TextField
            label=""
            sx={{marginRight: 1, backgroundColor: 'white', borderRadius: 2}}
            size="small"
            type="date"
            value={filterDeadline}
            onChange={(e) => setFilterDeadline(e.target.value)}
          />
        </label>
        <Button
          type="button"
          variant="contained"
          color="success"
          sx={{backgroundColor:"#165e83"}}
          onClick={() => {
            setFilterId('')
            setFilterStatus('すべて')
            setFilterDeadline('')
          }}
        >
          フィルタ解除
        </Button>
      </section>
      <section className="todo-list">
        <h2>一覧（{filteredTodos.length}件）</h2>
        {filteredTodos.length === 0 ? (
          <p>該当するTODOがありません</p>
        ) : (
          <div>
  {filteredTodos.map((todo) => (
    <Card sx={{ marginBottom: 2, boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'}}>
    <CardContent>
  
      <Typography variant="h6">
        {todo.title}
      </Typography>
  
      <Stack direction="row" spacing={2}>
        <Typography>
          ID: {todo.id}
        </Typography>
  
        <Typography>
          {todo.status}
        </Typography>
  
        <Typography>
          期限: {todo.deadline || '未設定'}
        </Typography>
      </Stack>

      <Typography sx={{ marginTop: 2 }}>
      詳細: {todo.detail || '（なし）'}
    </Typography>

        <Stack direction="row" spacing={2} sx={{ marginTop: 2 }}>
  <Button
    variant="outlined"
    sx={{backgroundColor:"#fff", borderColor:"#165e83", color:"#165e83"}}
    onClick={() => handleStartEdit(todo)}
  >
    編集
  </Button>

  <Button
    variant="outlined"
    color="error"
    
    onClick={() => handleDelete(todo.id)}
  >
    削除
  </Button>
</Stack>

      </CardContent>
    </Card>
  ))}
</div>
        )}
      </section>
      </Container>
  )
}
export default App
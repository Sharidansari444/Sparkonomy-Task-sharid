# UI Component Library

A comprehensive collection of reusable React components built to match the Figma design system exactly. All components use Tailwind CSS classes and follow consistent design patterns.

## Components

### Button
A versatile button component with multiple variants and sizes.

```jsx
import { Button } from './ui';

// Primary button
<Button variant="primary" size="medium">Click me</Button>

// Secondary button
<Button variant="secondary" size="large">Cancel</Button>

// With icon
<Button variant="primary" size="small">
  <Icon className="w-4 h-4" />
  Save
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline' | 'ghost'
- `size`: 'small' | 'medium' | 'large' | 'xl'
- `disabled`: boolean
- `onClick`: function
- `type`: 'button' | 'submit' | 'reset'

### Card
A container component with consistent styling and variants.

```jsx
import { Card } from './ui';

// Default card
<Card padding="medium">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>

// Selected card
<Card variant="selected" padding="large">
  <p>Selected content</p>
</Card>
```

**Props:**
- `variant`: 'default' | 'selected' | 'error' | 'success' | 'warning'
- `padding`: 'none' | 'small' | 'medium' | 'large' | 'xl'
- `onClick`: function (makes card clickable)

### Input
Form input component with label and error states.

```jsx
import { Input } from './ui';

// Basic input
<Input 
  label="Email Address"
  placeholder="Enter your email"
  value={email}
  onChange={setEmail}
/>

// Input with error
<Input 
  label="Password"
  type="password"
  error={true}
  helperText="Password must be at least 8 characters"
/>
```

**Props:**
- `label`: string
- `placeholder`: string
- `value`: string
- `onChange`: function
- `type`: 'text' | 'email' | 'password' | 'number'
- `disabled`: boolean
- `error`: boolean
- `helperText`: string

### Badge
Status indicator component with color variants.

```jsx
import { Badge } from './ui';

// Status badges
<Badge variant="success">Paid</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Overdue</Badge>
```

**Props:**
- `variant`: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'purple'
- `size`: 'small' | 'medium' | 'large'

### Avatar
User avatar component with initials or image.

```jsx
import { Avatar } from './ui';

// With initials
<Avatar initials="JD" size="medium" />

// With image
<Avatar 
  src="/path/to/image.jpg" 
  alt="John Doe" 
  size="large" 
/>

// Different shapes
<Avatar initials="AB" variant="square" />
<Avatar initials="CD" variant="rounded" />
```

**Props:**
- `src`: string (image URL)
- `alt`: string
- `initials`: string
- `size`: 'small' | 'medium' | 'large' | 'xl'
- `variant`: 'circle' | 'square' | 'rounded'

### Navbar
Navigation bar component with back button and title.

```jsx
import { Navbar, Avatar } from './ui';

// Basic navbar
<Navbar title="Dashboard" />

// With custom right element
<Navbar 
  title="Profile" 
  rightElement={<Avatar initials="JD" />}
/>

// Without back button
<Navbar 
  title="Settings" 
  showBackButton={false}
  rightElement={<Button>Save</Button>}
/>
```

**Props:**
- `title`: string
- `showBackButton`: boolean
- `onBackClick`: function
- `rightElement`: ReactNode

### StatusIndicator
Specialized status indicator for invoice states.

```jsx
import { StatusIndicator } from './ui';

// Invoice status indicators
<StatusIndicator status="fully-paid" showIcon={true} />
<StatusIndicator status="unpaid" />
<StatusIndicator status="overdue" showIcon={true} />
```

**Props:**
- `status`: 'fully-paid' | 'unpaid' | 'disputed' | 'paid' | 'partially-paid' | 'overdue' | 'awaited' | 'draft'
- `showIcon`: boolean

### TimePeriodSelector
Interactive time period selection component.

```jsx
import { TimePeriodSelector } from './ui';

<TimePeriodSelector 
  value="3Months"
  onChange={(period) => console.log(period)}
/>
```

**Props:**
- `value`: string
- `onChange`: function

## Design System

### Colors
- **Primary Purple**: #8134AF
- **Sparko Dark Grey**: #999999
- **Light Grey**: #F2F2F2
- **White Neutral**: #FFFFFF
- **Grey Text**: #6B7280
- **Pink**: #FF2D55
- **Green**: #34C759
- **Yellow**: #FFCC00

### Typography
- **Font Family**: Roboto
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold)

### Spacing
- **Small**: 0.75rem (12px)
- **Medium**: 1rem (16px)
- **Large**: 1.5rem (24px)
- **XL**: 2rem (32px)

### Border Radius
- **Small**: 0.75rem (12px)
- **Medium**: 1rem (16px)
- **Large**: 1.5rem (24px)
- **XL**: 2rem (32px)

## Usage Guidelines

1. **Consistency**: Always use the provided variants and sizes
2. **Accessibility**: Components include proper ARIA attributes
3. **Responsive**: All components are mobile-first
4. **Theming**: Colors and spacing follow the design system
5. **Performance**: Components are optimized for re-renders

## Examples

### Complete Form
```jsx
import { Card, Input, Button } from './ui';

<Card padding="large">
  <h2 className="text-xl font-semibold mb-4">Create Invoice</h2>
  <div className="space-y-4">
    <Input 
      label="Client Name"
      placeholder="Enter client name"
      value={clientName}
      onChange={setClientName}
    />
    <Input 
      label="Amount"
      type="number"
      placeholder="0.00"
      value={amount}
      onChange={setAmount}
    />
    <div className="flex gap-3">
      <Button variant="primary" onClick={handleSave}>
        Save Invoice
      </Button>
      <Button variant="secondary" onClick={handleCancel}>
        Cancel
      </Button>
    </div>
  </div>
</Card>
```

### Status List
```jsx
import { Card, StatusIndicator, Avatar } from './ui';

{invoices.map(invoice => (
  <Card key={invoice.id} padding="medium">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-medium">{invoice.clientName}</h3>
        <p className="text-sm text-gray-600">{invoice.amount}</p>
      </div>
      <div className="flex items-center gap-3">
        <StatusIndicator status={invoice.status} />
        <Avatar initials={invoice.initials} size="small" />
      </div>
    </div>
  </Card>
))}
```

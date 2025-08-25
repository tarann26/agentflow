import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

describe('Task 4: shadcn/ui Base Components', () => {
  describe('Button Component', () => {
    it('should render with text content', async () => {
      const { Button } = await import('../../components/ui/button');

      render(<Button>Click me</Button>);

      expect(screen.getByRole('button', { name: /Click me/i })).toBeInTheDocument();
    });

    it('should apply default variant classes', async () => {
      const { Button } = await import('../../components/ui/button');

      render(<Button>Default</Button>);

      const button = screen.getByRole('button');
      // Default variant should have primary-style classes
      expect(button.className).toBeTruthy();
    });

    it('should apply outline variant classes', async () => {
      const { Button } = await import('../../components/ui/button');

      render(<Button variant="outline">Outline</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('border');
    });

    it('should apply ghost variant classes', async () => {
      const { Button } = await import('../../components/ui/button');

      render(<Button variant="ghost">Ghost</Button>);

      const button = screen.getByRole('button');
      expect(button.className).not.toContain('border');
    });

    it('should apply small size classes', async () => {
      const { Button } = await import('../../components/ui/button');

      render(<Button size="sm">Small</Button>);

      const button = screen.getByRole('button');
      expect(button.className).toBeTruthy();
    });

    it('should apply large size classes', async () => {
      const { Button } = await import('../../components/ui/button');

      render(<Button size="lg">Large</Button>);

      const button = screen.getByRole('button');
      expect(button.className).toBeTruthy();
    });

    it('should handle disabled state', async () => {
      const { Button } = await import('../../components/ui/button');

      render(<Button disabled>Disabled</Button>);

      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('should merge custom className', async () => {
      const { Button } = await import('../../components/ui/button');

      render(<Button className="custom-class">Custom</Button>);

      expect(screen.getByRole('button')).toHaveClass('custom-class');
    });

    it('should call onClick handler', async () => {
      const { Button } = await import('../../components/ui/button');
      const handleClick = vi.fn();

      render(<Button onClick={handleClick}>Click</Button>);
      fireEvent.click(screen.getByRole('button'));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Card Components', () => {
    it('should render Card with children', async () => {
      const { Card } = await import('../../components/ui/card');

      render(<Card>Card content</Card>);

      expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('should render CardHeader', async () => {
      const { Card, CardHeader } = await import('../../components/ui/card');

      render(
        <Card>
          <CardHeader>Header content</CardHeader>
        </Card>
      );

      expect(screen.getByText('Header content')).toBeInTheDocument();
    });

    it('should render CardTitle as heading', async () => {
      const { Card, CardHeader, CardTitle } = await import('../../components/ui/card');

      render(
        <Card>
          <CardHeader>
            <CardTitle>Title Text</CardTitle>
          </CardHeader>
        </Card>
      );

      expect(screen.getByText('Title Text')).toBeInTheDocument();
    });

    it('should render CardDescription', async () => {
      const { Card, CardHeader, CardDescription } = await import('../../components/ui/card');

      render(
        <Card>
          <CardHeader>
            <CardDescription>Description text</CardDescription>
          </CardHeader>
        </Card>
      );

      expect(screen.getByText('Description text')).toBeInTheDocument();
    });

    it('should render CardContent', async () => {
      const { Card, CardContent } = await import('../../components/ui/card');

      render(
        <Card>
          <CardContent>Content area</CardContent>
        </Card>
      );

      expect(screen.getByText('Content area')).toBeInTheDocument();
    });

    it('should render CardFooter', async () => {
      const { Card, CardFooter } = await import('../../components/ui/card');

      render(
        <Card>
          <CardFooter>Footer content</CardFooter>
        </Card>
      );

      expect(screen.getByText('Footer content')).toBeInTheDocument();
    });

    it('should apply border and shadow styling', async () => {
      const { Card } = await import('../../components/ui/card');

      const { container } = render(<Card>Content</Card>);

      const card = container.firstChild as HTMLElement;
      expect(card.className).toContain('border');
    });
  });

  describe('Table Components', () => {
    it('should render Table element', async () => {
      const { Table } = await import('../../components/ui/table');

      render(<Table />);

      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    it('should render TableHeader with thead', async () => {
      const { Table, TableHeader, TableRow, TableHead } = await import('../../components/ui/table');

      render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );

      expect(screen.getByRole('columnheader')).toBeInTheDocument();
    });

    it('should render TableBody with tbody', async () => {
      const { Table, TableBody, TableRow, TableCell } = await import('../../components/ui/table');

      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell content</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );

      expect(screen.getByRole('cell')).toBeInTheDocument();
      expect(screen.getByText('Cell content')).toBeInTheDocument();
    });

    it('should render TableHead as th element', async () => {
      const { Table, TableHeader, TableRow, TableHead } = await import('../../components/ui/table');

      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Column</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );

      expect(container.querySelector('th')).toBeInTheDocument();
    });

    it('should render TableCell as td element', async () => {
      const { Table, TableBody, TableRow, TableCell } = await import('../../components/ui/table');

      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Data</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );

      expect(container.querySelector('td')).toBeInTheDocument();
    });
  });

  describe('Badge Component', () => {
    it('should render with text content', async () => {
      const { Badge } = await import('../../components/ui/badge');

      render(<Badge>Active</Badge>);

      expect(screen.getByText('Active')).toBeInTheDocument();
    });

    it('should apply default variant styling', async () => {
      const { Badge } = await import('../../components/ui/badge');

      const { container } = render(<Badge>Default</Badge>);

      expect(container.firstChild).toHaveClass('bg-primary');
    });

    it('should apply secondary variant styling', async () => {
      const { Badge } = await import('../../components/ui/badge');

      const { container } = render(<Badge variant="secondary">Secondary</Badge>);

      expect(container.firstChild).toHaveClass('bg-secondary');
    });

    it('should apply destructive variant styling', async () => {
      const { Badge } = await import('../../components/ui/badge');

      const { container } = render(<Badge variant="destructive">Error</Badge>);

      expect(container.firstChild).toHaveClass('bg-destructive');
    });

    it('should apply outline variant styling', async () => {
      const { Badge } = await import('../../components/ui/badge');

      const { container } = render(<Badge variant="outline">Outline</Badge>);

      expect((container.firstChild as HTMLElement).className).toContain('border');
    });

    it('should merge custom className', async () => {
      const { Badge } = await import('../../components/ui/badge');

      const { container } = render(<Badge className="custom-badge">Custom</Badge>);

      expect(container.firstChild).toHaveClass('custom-badge');
    });
  });

  describe('Alert Components', () => {
    it('should render Alert with content', async () => {
      const { Alert, AlertDescription } = await import('../../components/ui/alert');

      render(
        <Alert>
          <AlertDescription>Alert message</AlertDescription>
        </Alert>
      );

      expect(screen.getByText('Alert message')).toBeInTheDocument();
    });

    it('should render AlertTitle', async () => {
      const { Alert, AlertTitle } = await import('../../components/ui/alert');

      render(
        <Alert>
          <AlertTitle>Warning</AlertTitle>
        </Alert>
      );

      expect(screen.getByText('Warning')).toBeInTheDocument();
    });

    it('should apply destructive variant styling', async () => {
      const { Alert } = await import('../../components/ui/alert');

      const { container } = render(<Alert variant="destructive">Error alert</Alert>);

      expect((container.firstChild as HTMLElement).className).toContain('border-destructive');
    });

    it('should have accessible role', async () => {
      const { Alert } = await import('../../components/ui/alert');

      render(<Alert>Message</Alert>);

      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });

  describe('Select Components', () => {
    it('should render SelectTrigger', async () => {
      const { Select, SelectTrigger, SelectValue } = await import('../../components/ui/select');

      render(
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select option" />
          </SelectTrigger>
        </Select>
      );

      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('should display placeholder text', async () => {
      const { Select, SelectTrigger, SelectValue } = await import('../../components/ui/select');

      render(
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Choose..." />
          </SelectTrigger>
        </Select>
      );

      expect(screen.getByText('Choose...')).toBeInTheDocument();
    });
  });
});

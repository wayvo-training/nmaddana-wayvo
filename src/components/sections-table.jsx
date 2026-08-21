"use client";

import { useEffect, useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
  FileText,
  Layers,
  CircleCheck,
  Target,
  Hash,
  User,
  Plus,
} from "lucide-react";

export default function SectionsTable() {
  const [rows, setRows] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [dialogMode, setDialogMode] = useState("edit");
  const [headerSort, setHeaderSort] = useState(null);

  async function fetchData() {
    try {
      setLoading(true);

      const response = await fetch(`/api/sections?page=${page}&limit=${limit}`);

      const result = await response.json();

      setRows(result.data);
      setTotal(result.total);
      setTotalPages(result.totalPages);
      setSelectedRows([]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }

  const [visibleColumns, setVisibleColumns] = useState({
    header: true,
    section_type: true,
    status: true,
    target: true,
    limit: true,
    reviewer: true,
  });

  const visibleColumnCount =
    Object.values(visibleColumns).filter(Boolean).length + 2;

  const displayedRows = [...rows].sort((a, b) => {
  if (headerSort === null) {
    return 0;
  }

  const headerA = String(a.header || "").toLowerCase();
  const headerB = String(b.header || "").toLowerCase();

  if (headerSort === "asc") {
    return headerA.localeCompare(headerB);
  }

  return headerB.localeCompare(headerA);
});

  function toggleColumn(column) {
    setVisibleColumns((current) => ({
      ...current,
      [column]: !current[column],
    }));
  }

  function handleEdit(row) {
    setEditingRow({ ...row });
    setDialogMode("edit");
    setEditDialogOpen(true);
  }

  function handleAdd() {
    setEditingRow({
      id: Date.now(),
      header: "",
      section_type: "",
      status: "",
      target: "",
      limit_value: "",
      reviewer: "",
    });

    setDialogMode("add");
    setEditDialogOpen(true);
  }

  function handleDelete(id) {
    setRows((currentRows) => currentRows.filter((row) => row.id !== id));

    setSelectedRows((currentSelected) =>
      currentSelected.filter((rowId) => rowId !== id),
    );

    setTotal((currentTotal) => currentTotal - 1);
  }

  useEffect(() => {
    fetchData();
  }, [page, limit]);

  function toggleRow(id) {
    setSelectedRows((current) => {
      if (current.includes(id)) {
        return current.filter((rowId) => rowId !== id);
      }

      return [...current, id];
    });
  }

  function handleHeaderSort() {
  setHeaderSort((current) => {
    if (current === null) {
      return "asc";
    }

    if (current === "asc") {
      return "desc";
    }

    return null;
  });
}

  function toggleAllRows() {
    if (selectedRows.length === rows.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(rows.map((row) => row.id));
    }
  }

  function getStatusBadge(status) {
    if (status === "Done") {
      return (
        <Badge variant="outline" className="border-green-200 text-green-600">
          <span className="mr-1 h-2 w-2 rounded-full bg-green-500" />
          Done
        </Badge>
      );
    }

    return (
      <Badge variant="outline" className="border-gray-200 text-gray-600">
        <span className="mr-1 h-2 w-2 rounded-full bg-gray-400" />
        In Process
      </Badge>
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Top tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            Outline
          </Button>

          <Button variant="ghost" size="sm">
            Past Performance
            <span className="ml-1 rounded-full bg-gray-200 px-1.5 text-xs">
              3
            </span>
          </Button>

          <Button variant="ghost" size="sm">
            Key Personnel
            <span className="ml-1 rounded-full bg-gray-200 px-1.5 text-xs">
              2
            </span>
          </Button>

          <Button variant="ghost" size="sm">
            Focus Documents
          </Button>
        </div>

        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">
                ⚙ Customize Columns
              </Button>
            </PopoverTrigger>

            <PopoverContent align="end" className="w-[240px] p-4">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium">Customize Columns</h4>

                  <p className="text-sm text-muted-foreground">
                    Select the columns you want to display.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Header */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={visibleColumns.header}
                      onCheckedChange={() => toggleColumn("header")}
                    />
                    <span className="text-sm">Header</span>
                  </label>

                  {/* Section Type */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={visibleColumns.section_type}
                      onCheckedChange={() => toggleColumn("section_type")}
                    />
                    <span className="text-sm">Section Type</span>
                  </label>

                  {/* Status */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={visibleColumns.status}
                      onCheckedChange={() => toggleColumn("status")}
                    />
                    <span className="text-sm">Status</span>
                  </label>

                  {/* Target */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={visibleColumns.target}
                      onCheckedChange={() => toggleColumn("target")}
                    />
                    <span className="text-sm">Target</span>
                  </label>

                  {/* Limit */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={visibleColumns.limit}
                      onCheckedChange={() => toggleColumn("limit")}
                    />
                    <span className="text-sm">Limit</span>
                  </label>

                  {/* Reviewer */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={visibleColumns.reviewer}
                      onCheckedChange={() => toggleColumn("reviewer")}
                    />
                    <span className="text-sm">Reviewer</span>
                  </label>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Button variant="outline" size="sm" onClick={handleAdd}>
            + Add Rows
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox
                  checked={
                    rows.length > 0 && selectedRows.length === rows.length
                  }
                  onCheckedChange={toggleAllRows}
                />
              </TableHead>

              {visibleColumns.header && (
  <TableHead>
    <button
      type="button"
      onClick={handleHeaderSort}
      className="flex items-center gap-2 font-medium hover:text-primary"
    >
      Header

      {headerSort === null && (
        <span className="text-muted-foreground">↕</span>
      )}

      {headerSort === "asc" && (
        <span className="text-primary">↑</span>
      )}

      {headerSort === "desc" && (
        <span className="text-primary">↓</span>
      )}
    </button>
  </TableHead>
)}

              {visibleColumns.section_type && (
                <TableHead>Section Type</TableHead>
              )}

              {visibleColumns.status && <TableHead>Status</TableHead>}

              {visibleColumns.target && <TableHead>Target</TableHead>}

              {visibleColumns.limit && <TableHead>Limit</TableHead>}

              {visibleColumns.reviewer && <TableHead>Reviewer</TableHead>}

              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={visibleColumnCount}
                  className="h-24 text-center"
                >
                  Loading...
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={visibleColumnCount}
                  className="h-24 text-center"
                >
                  No data found.
                </TableCell>
              </TableRow>
            ) : (
              displayedRows.map((row) => (
                <TableRow key={row.id}>
                  {/* Checkbox */}
                  <TableCell>
                    <Checkbox
                      checked={selectedRows.includes(row.id)}
                      onCheckedChange={() => toggleRow(row.id)}
                    />
                  </TableCell>

                  {/* Header */}
                  {visibleColumns.header && (
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <span className="cursor-grab text-gray-400">⋮⋮</span>

                        {row.header}
                      </div>
                    </TableCell>
                  )}

                  {/* Section type */}
                  {visibleColumns.section_type && (
                    <TableCell>
                      <Badge variant="outline">{row.section_type}</Badge>
                    </TableCell>
                  )}

                  {/* Status */}
                  {visibleColumns.status && (
                    <TableCell>{getStatusBadge(row.status)}</TableCell>
                  )}

                  {/* Target */}
                  {visibleColumns.target && <TableCell>{row.target}</TableCell>}

                  {/* Limit */}
                  {visibleColumns.limit && (
                    <TableCell>{row.limit_value}</TableCell>
                  )}
                  {/* Reviewer */}
                  {visibleColumns.reviewer && (
                    <TableCell>
                      {row.reviewer ? (
                        row.reviewer
                      ) : (
                        <Select>
                          <SelectTrigger className="w-[140px]">
                            <SelectValue placeholder="Assign reviewer" />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectItem value="eddie">Eddie Lake</SelectItem>

                            <SelectItem value="jamik">
                              Jamik Tshpulatov
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </TableCell>
                  )}

                  {/* Menu */}
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className={"flex flex-col"}
                      >
                        <DropdownMenuItem onClick={() => handleEdit(row)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() => handleDelete(row.id)}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px] overflow-hidden p-0">
            {/* Header */}
            <DialogHeader className="border-b bg-muted/30 px-6 py-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <Pencil className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <DialogTitle>
                    {dialogMode === "edit" ? "Edit Section" : "Add Section"}
                  </DialogTitle>

                  <DialogDescription className="mt-1">
                    {dialogMode === "edit"
                      ? "Update the details of this section below."
                      : "Enter the details to create a new section."}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            {/* Form */}
            {editingRow && (
              <div className="px-6 py-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Header */}
                  <div className="grid gap-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      Header
                    </label>

                    <Input
                      className="h-10"
                      placeholder="Enter header"
                      value={editingRow.header || ""}
                      onChange={(e) =>
                        setEditingRow({
                          ...editingRow,
                          header: e.target.value,
                        })
                      }
                    />
                  </div>

                  {/* Section Type */}
                  <div className="grid gap-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <Layers className="h-4 w-4 text-muted-foreground" />
                      Section Type
                    </label>

                    <Input
                      className="h-10"
                      placeholder="Enter section type"
                      value={editingRow.section_type || ""}
                      onChange={(e) =>
                        setEditingRow({
                          ...editingRow,
                          section_type: e.target.value,
                        })
                      }
                    />
                  </div>

                  {/* Status */}
                  <div className="grid gap-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <CircleCheck className="h-4 w-4 text-muted-foreground" />
                      Status
                    </label>

                    <Input
                      className="h-10"
                      placeholder="Enter status"
                      value={editingRow.status || ""}
                      onChange={(e) =>
                        setEditingRow({
                          ...editingRow,
                          status: e.target.value,
                        })
                      }
                    />
                  </div>

                  {/* Target */}
                  <div className="grid gap-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <Target className="h-4 w-4 text-muted-foreground" />
                      Target
                    </label>

                    <Input
                      className="h-10"
                      placeholder="Enter target"
                      value={editingRow.target || ""}
                      onChange={(e) =>
                        setEditingRow({
                          ...editingRow,
                          target: e.target.value,
                        })
                      }
                    />
                  </div>

                  {/* Limit */}
                  <div className="grid gap-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <Hash className="h-4 w-4 text-muted-foreground" />
                      Limit
                    </label>

                    <Input
                      className="h-10"
                      type="number"
                      placeholder="Enter limit"
                      value={editingRow.limit_value || ""}
                      onChange={(e) =>
                        setEditingRow({
                          ...editingRow,
                          limit_value: e.target.value,
                        })
                      }
                    />
                  </div>

                  {/* Reviewer */}
                  <div className="grid gap-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <User className="h-4 w-4 text-muted-foreground" />
                      Reviewer
                    </label>

                    <Input
                      className="h-10"
                      placeholder="Enter reviewer"
                      value={editingRow.reviewer || ""}
                      onChange={(e) =>
                        setEditingRow({
                          ...editingRow,
                          reviewer: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Footer */}
            <DialogFooter className="border-t bg-muted/20 px-6 py-4">
              <Button
                variant="outline"
                onClick={() => setEditDialogOpen(false)}
              >
                Cancel
              </Button>

              <Button
                onClick={() => {
                  if (dialogMode === "edit") {
                    // Update existing row
                    setRows((currentRows) =>
                      currentRows.map((row) =>
                        row.id === editingRow.id ? editingRow : row,
                      ),
                    );
                  } else {
                    // Add new row
                    setRows((currentRows) => [...currentRows, editingRow]);

                    setTotal((currentTotal) => currentTotal + 1);
                  }

                  setEditDialogOpen(false);
                  setEditingRow(null);
                }}
              >
                {dialogMode === "edit" ? (
                  <>
                    <Pencil className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Section
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Bottom pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {selectedRows.length} of {total} row(s) selected.
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm">Rows per page</span>

            <Select
              value={String(limit)}
              onValueChange={(value) => {
                setLimit(Number(value));
                setPage(1);
              }}
            >
              <SelectTrigger className="w-[70px]">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="10">10</SelectItem>

                <SelectItem value="20">20</SelectItem>

                <SelectItem value="30">30</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <span className="text-sm">
            Page {page} of {totalPages}
          </span>

          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon"
              disabled={page === 1}
              onClick={() => setPage(1)}
            >
              «
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={page === 1}
              onClick={() => setPage((current) => current - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={page === totalPages}
              onClick={() => setPage((current) => current + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={page === totalPages}
              onClick={() => setPage(totalPages)}
            >
              »
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

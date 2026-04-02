import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Package,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../context/AppContext";
import { PRODUCTS, type Product } from "../data/products";

export default function AdminPage() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    brand: "MRF",
    category: "Bats",
    price: "",
    stock: "",
  });

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold">
          Please log in to access admin panel
        </h2>
        <Link to="/login">
          <Button
            className="bg-cricket-green text-white"
            data-ocid="admin.primary_button"
          >
            Login
          </Button>
        </Link>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🔒</div>
        <h2 className="text-xl font-bold">Access Denied</h2>
        <p className="text-muted-foreground text-sm">
          You need admin access to view this page.
        </p>
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="text-cricket-green hover:underline text-sm"
        >
          Go home
        </button>
      </div>
    );
  }

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const p: Product = {
      id: Date.now(),
      name: newProduct.name,
      brand: newProduct.brand as Product["brand"],
      category: newProduct.category as Product["category"],
      price: Number(newProduct.price),
      rating: 0,
      reviewCount: 0,
      stock: Number(newProduct.stock),
      description: "New product added via admin panel.",
      specifications: {},
      featured: false,
      image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg",
    };
    setProducts((prev) => [p, ...prev]);
    setAddOpen(false);
    setNewProduct({
      name: "",
      brand: "MRF",
      category: "Bats",
      price: "",
      stock: "",
    });
  };

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      color: "text-cricket-green",
    },
    {
      label: "Total Orders",
      value: "243",
      icon: ShoppingBag,
      color: "text-blue-600",
    },
    {
      label: "Revenue (Est.)",
      value: "₹4.2L",
      icon: TrendingUp,
      color: "text-cricket-green",
    },
    {
      label: "Customers",
      value: "1,847",
      icon: Users,
      color: "text-purple-600",
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-display font-bold uppercase tracking-wider">
              Admin <span className="text-cricket-green">Dashboard</span>
            </h1>
            <p className="text-muted-foreground text-sm">
              Welcome back, {user.name}!
            </p>
          </div>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button
                className="bg-cricket-green text-white hover:bg-cricket-green-hover font-bold"
                data-ocid="admin.open_modal_button"
              >
                <Plus size={16} className="mr-2" /> Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md" data-ocid="admin.dialog">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddProduct} className="space-y-4 mt-2">
                <div>
                  <Label className="text-xs font-semibold mb-1.5 block">
                    Product Name
                  </Label>
                  <Input
                    required
                    placeholder="Product name"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, name: e.target.value }))
                    }
                    data-ocid="admin.input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-semibold mb-1.5 block">
                      Category
                    </Label>
                    <Input
                      value={newProduct.category}
                      onChange={(e) =>
                        setNewProduct((p) => ({
                          ...p,
                          category: e.target.value,
                        }))
                      }
                      data-ocid="admin.input"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-semibold mb-1.5 block">
                      Brand
                    </Label>
                    <Input
                      value={newProduct.brand}
                      onChange={(e) =>
                        setNewProduct((p) => ({ ...p, brand: e.target.value }))
                      }
                      data-ocid="admin.input"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-semibold mb-1.5 block">
                      Price (₹)
                    </Label>
                    <Input
                      type="number"
                      required
                      placeholder="999"
                      value={newProduct.price}
                      onChange={(e) =>
                        setNewProduct((p) => ({ ...p, price: e.target.value }))
                      }
                      data-ocid="admin.input"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-semibold mb-1.5 block">
                      Stock
                    </Label>
                    <Input
                      type="number"
                      required
                      placeholder="10"
                      value={newProduct.stock}
                      onChange={(e) =>
                        setNewProduct((p) => ({ ...p, stock: e.target.value }))
                      }
                      data-ocid="admin.input"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button
                    type="submit"
                    className="flex-1 bg-cricket-green text-white"
                    data-ocid="admin.confirm_button"
                  >
                    Add Product
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setAddOpen(false)}
                    data-ocid="admin.cancel_button"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          data-ocid="admin.section"
        >
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="bg-card border border-cricket-border rounded-xl p-5 shadow-card"
            >
              <div className={`${color} mb-2`}>
                <Icon size={22} />
              </div>
              <div className="text-2xl font-display font-black">{value}</div>
              <div className="text-xs text-muted-foreground font-semibold">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Products Table */}
        <div
          className="bg-card border border-cricket-border rounded-xl overflow-hidden shadow-card"
          data-ocid="admin.table"
        >
          <div className="p-5 border-b border-cricket-border">
            <h2 className="font-bold text-sm uppercase tracking-wider">
              Products ({products.length})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.slice(0, 15).map((product, i) => (
                  <TableRow key={product.id} data-ocid={`admin.row.${i + 1}`}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 rounded-lg object-cover bg-cricket-off-white"
                        />
                        <span className="text-xs font-semibold line-clamp-2 max-w-[180px]">
                          {product.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">{product.brand}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px]">
                        {product.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm font-bold">
                      ₹{product.price.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-xs font-semibold ${
                          product.stock > 10
                            ? "text-cricket-green"
                            : product.stock > 0
                              ? "text-yellow-600"
                              : "text-cricket-red"
                        }`}
                      >
                        {product.stock}
                      </span>
                    </TableCell>
                    <TableCell>
                      {product.featured ? (
                        <Badge className="bg-cricket-green text-white text-[10px]">
                          Featured
                        </Badge>
                      ) : product.isNew ? (
                        <Badge className="bg-blue-500 text-white text-[10px]">
                          New
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px]">
                          Active
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 px-2 text-xs"
                          onClick={() => setEditProduct(product)}
                          data-ocid={`admin.edit_button.${i + 1}`}
                        >
                          <Pencil size={12} className="mr-1" /> Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 px-2 text-xs border-cricket-red text-cricket-red hover:bg-cricket-red hover:text-white"
                          onClick={() => deleteProduct(product.id)}
                          data-ocid={`admin.delete_button.${i + 1}`}
                        >
                          <Trash2 size={12} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Edit Product Dialog */}
        {editProduct && (
          <Dialog
            open={!!editProduct}
            onOpenChange={() => setEditProduct(null)}
          >
            <DialogContent className="max-w-md" data-ocid="admin.dialog">
              <DialogHeader>
                <DialogTitle>Edit Product</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div>
                  <Label className="text-xs font-semibold mb-1.5 block">
                    Product Name
                  </Label>
                  <Input
                    value={editProduct.name}
                    onChange={(e) =>
                      setEditProduct((p) =>
                        p ? { ...p, name: e.target.value } : null,
                      )
                    }
                    data-ocid="admin.input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-semibold mb-1.5 block">
                      Price (₹)
                    </Label>
                    <Input
                      type="number"
                      value={editProduct.price}
                      onChange={(e) =>
                        setEditProduct((p) =>
                          p ? { ...p, price: Number(e.target.value) } : null,
                        )
                      }
                      data-ocid="admin.input"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-semibold mb-1.5 block">
                      Stock
                    </Label>
                    <Input
                      type="number"
                      value={editProduct.stock}
                      onChange={(e) =>
                        setEditProduct((p) =>
                          p ? { ...p, stock: Number(e.target.value) } : null,
                        )
                      }
                      data-ocid="admin.input"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-cricket-green text-white"
                    onClick={() => {
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === editProduct!.id ? editProduct! : p,
                        ),
                      );
                      setEditProduct(null);
                    }}
                    data-ocid="admin.save_button"
                  >
                    Save Changes
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setEditProduct(null)}
                    data-ocid="admin.cancel_button"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </main>
  );
}

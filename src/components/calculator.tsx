"use client";

import { useState, useTransition, ReactNode } from 'react';
import { Lightbulb, Delete } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { getMathHint } from '@/ai/flows/get-math-hint';
import { cn } from '@/lib/utils';
import { useToast } from "@/hooks/use-toast"

export function Calculator() {
  const [displayValue, setDisplayValue] = useState('0');
  const [hint, setHint] = useState<string | null>(null);
  const [isHintLoading, startHintTransition] = useTransition();
  const { toast } = useToast();
  const hintsDisabled = process.env.NEXT_PUBLIC_HINTS_DISABLED === 'true';

  const handleHint = () => {
    if (hintsDisabled) return;
    startHintTransition(async () => {
      if (displayValue && displayValue !== '0' && displayValue !== 'Error') {
        try {
          const { hint } = await getMathHint({ calculation: displayValue });
          setHint(hint);
        } catch (error) {
          setHint("Sorry, I couldn't get a hint right now.");
          toast({
            title: "Hint Error",
            description: "There was an issue fetching the hint.",
            variant: "destructive"
          });
        }
      } else {
        setHint("Enter a calculation to get a hint.");
      }
    });
  };

  const evaluateExpression = (expr: string): string => {
    try {
      const sanitizedExpr = expr.replace(/[^0-9+\-*/.]/g, '');
      if (
        /[+\-*/.]{2,}/.test(sanitizedExpr) ||
        /^[*/]/.test(sanitizedExpr) ||
        /[+\-*/.]$/.test(sanitizedExpr)
      ) {
        return 'Error';
      }
      
      const result = new Function(`return ${sanitizedExpr}`)();

      if (typeof result !== 'number' || !isFinite(result)) {
        return 'Error';
      }
      
      return String(Number(result.toPrecision(15)));
    } catch (error) {
      return 'Error';
    }
  };

  const handleButtonClick = (value: string) => {
    setHint(null);
    if (value === '=') {
      setDisplayValue(evaluateExpression(displayValue));
      return;
    }
    if (value === 'C') {
      setDisplayValue('0');
      return;
    }
    if (value === 'DEL') {
      setDisplayValue(prev => (prev.length > 1 && prev !== 'Error') ? prev.slice(0, -1) : '0');
      return;
    }

    setDisplayValue(prev => {
      const isOperator = (val: string) => ['+', '-', '*', '/'].includes(val);
      const lastCharIsOperator = isOperator(prev.slice(-1));

      if ((prev === '0' && value !== '.') || prev === 'Error') {
        return value;
      }
      if (isOperator(value) && lastCharIsOperator) {
        return prev.slice(0, -1) + value;
      }
      return prev + value;
    });
  };

  const buttons: { label: ReactNode; value: string; className?: string; isHint?: boolean }[] = [
    { label: 'C', value: 'C', className: 'bg-muted hover:bg-muted/80' },
    { label: <Delete />, value: 'DEL', className: 'bg-muted hover:bg-muted/80' },
    { label: <Lightbulb />, value: 'HINT', isHint: true, className: 'bg-muted hover:bg-muted/80' },
    { label: '÷', value: '/', className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
    { label: '7', value: '7' },
    { label: '8', value: '8' },
    { label: '9', value: '9' },
    { label: '×', value: '*', className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
    { label: '4', value: '4' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '-', value: '-', className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '+', value: '+', className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
    { label: '0', value: '0', className: 'col-span-2' },
    { label: '.', value: '.' },
    { label: '=', value: '=', className: 'bg-primary text-primary-foreground hover:bg-primary/90' },
  ];

  return (
    <Card className="w-full max-w-xs sm:max-w-sm mx-auto shadow-2xl rounded-2xl overflow-hidden border-2 border-primary/10 bg-card/50 backdrop-blur-sm">
      <div className="p-4">
        <div className="w-full text-right text-5xl font-bold p-4 rounded-lg bg-background/50 h-24 overflow-x-auto overflow-y-hidden break-words text-ellipsis text-foreground">
          {displayValue}
        </div>
      </div>
      <CardContent>
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((button) => 
            button.isHint ? (
              <Popover key={button.value} onOpenChange={(open) => !open && setHint(null)}>
                <PopoverTrigger asChild>
                  <Button
                    onClick={handleHint}
                    disabled={hintsDisabled}
                    variant="default"
                    className={cn("text-2xl h-16 w-full active:scale-95 transition-transform", button.className)}
                    aria-label="Get a hint"
                  >
                    <Lightbulb />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 font-body">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <h4 className="font-medium leading-none font-headline">Math Hint</h4>
                      <p className="text-sm text-muted-foreground">
                        {hintsDisabled
                          ? 'The hint feature is currently unavailable.'
                          : isHintLoading
                          ? 'Thinking of a hint...'
                          : hint || 'Click the hint button for a suggestion.'}
                      </p>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <Button
                key={button.value}
                onClick={() => handleButtonClick(button.value)}
                variant="default"
                className={cn("text-2xl h-16 w-full active:scale-95 transition-transform", button.className)}
              >
                {button.label}
              </Button>
            )
          )}
        </div>
      </CardContent>
    </Card>
  );
}
